import { Router } from "express";
import { and, eq, or } from "drizzle-orm";
import { db } from "../db.js";
import { orders, users } from "@delivery/shared";
import {
  createOrderSchema,
  updateOrderStatusSchema,
} from "@delivery/shared";
import { authMiddleware, requireRole } from "../auth.js";
import type { OrderDTO, OrderStatus } from "@delivery/shared";

export const ordersRouter = Router();
ordersRouter.use(authMiddleware);

type OrderRow = typeof orders.$inferSelect;

function toOrderDTO(order: OrderRow): OrderDTO {
  return {
    id: order.id,
    customerId: order.customerId,
    driverId: order.driverId,
    pickupAddress: order.pickupAddress,
    pickupLat: order.pickupLat,
    pickupLng: order.pickupLng,
    dropoffAddress: order.dropoffAddress,
    dropoffLat: order.dropoffLat,
    dropoffLng: order.dropoffLng,
    notes: order.notes,
    status: order.status,
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
  };
}

/** Which statuses a driver may move an order INTO, given its current status. */
const ALLOWED_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: [],
  accepted: ["picked_up", "cancelled"],
  picked_up: ["in_transit", "cancelled"],
  in_transit: ["delivered"],
  delivered: [],
  cancelled: [],
};

function canView(order: OrderRow, user: { id: number; role: string }): boolean {
  if (user.role === "admin") return true;
  if (user.role === "customer") return order.customerId === user.id;
  if (user.role === "driver") {
    return order.driverId === user.id || order.status === "pending";
  }
  return false;
}

// ---------------------------------------------------------------------------
// POST /api/orders - customer creates a new delivery order
// ---------------------------------------------------------------------------
ordersRouter.post("/", requireRole("customer"), async (req, res) => {
  const parsed = createOrderSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }

  const [created] = await db
    .insert(orders)
    .values({ ...parsed.data, customerId: req.user!.id })
    .returning();

  res.status(201).json(toOrderDTO(created));
});

// ---------------------------------------------------------------------------
// GET /api/orders - list orders visible to the current user
//   customer -> their own orders
//   driver   -> unclaimed (pending) orders + orders assigned to them
//   admin    -> all orders
// ---------------------------------------------------------------------------
ordersRouter.get("/", async (req, res) => {
  const user = req.user!;
  let rows: OrderRow[];

  if (user.role === "admin") {
    rows = await db.query.orders.findMany({ orderBy: (o, { desc }) => desc(o.createdAt) });
  } else if (user.role === "customer") {
    rows = await db.query.orders.findMany({
      where: eq(orders.customerId, user.id),
      orderBy: (o, { desc }) => desc(o.createdAt),
    });
  } else {
    rows = await db.query.orders.findMany({
      where: or(eq(orders.status, "pending"), eq(orders.driverId, user.id)),
      orderBy: (o, { desc }) => desc(o.createdAt),
    });
  }

  res.json(rows.map(toOrderDTO));
});

// ---------------------------------------------------------------------------
// GET /api/orders/:id
// ---------------------------------------------------------------------------
ordersRouter.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const order = await db.query.orders.findFirst({ where: eq(orders.id, id) });
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  if (!canView(order, req.user!)) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  res.json(toOrderDTO(order));
});

// ---------------------------------------------------------------------------
// PATCH /api/orders/:id/accept - a driver claims a pending order
// ---------------------------------------------------------------------------
ordersRouter.patch("/:id/accept", requireRole("driver"), async (req, res) => {
  const id = Number(req.params.id);
  const order = await db.query.orders.findFirst({ where: eq(orders.id, id) });
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  if (order.status !== "pending") {
    res.status(409).json({ error: "Order is no longer available" });
    return;
  }

  const [updated] = await db
    .update(orders)
    .set({ driverId: req.user!.id, status: "accepted", updatedAt: new Date() })
    .where(and(eq(orders.id, id), eq(orders.status, "pending")))
    .returning();

  if (!updated) {
    // Someone else grabbed it between our read and write.
    res.status(409).json({ error: "Order is no longer available" });
    return;
  }

  res.json(toOrderDTO(updated));
});

// ---------------------------------------------------------------------------
// PATCH /api/orders/:id/status - the assigned driver advances order status
// ---------------------------------------------------------------------------
ordersRouter.patch("/:id/status", requireRole("driver"), async (req, res) => {
  const id = Number(req.params.id);
  const parsed = updateOrderStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }

  const order = await db.query.orders.findFirst({ where: eq(orders.id, id) });
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  if (order.driverId !== req.user!.id) {
    res.status(403).json({ error: "You are not assigned to this order" });
    return;
  }

  const allowed = ALLOWED_TRANSITIONS[order.status];
  if (!allowed.includes(parsed.data.status)) {
    res.status(409).json({
      error: `Cannot move order from "${order.status}" to "${parsed.data.status}"`,
    });
    return;
  }

  const [updated] = await db
    .update(orders)
    .set({ status: parsed.data.status, updatedAt: new Date() })
    .where(eq(orders.id, id))
    .returning();

  res.json(toOrderDTO(updated));
});

// ---------------------------------------------------------------------------
// GET /api/orders/:id/driver-location - live position of the assigned driver
// ---------------------------------------------------------------------------
ordersRouter.get("/:id/driver-location", async (req, res) => {
  const id = Number(req.params.id);
  const order = await db.query.orders.findFirst({ where: eq(orders.id, id) });
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  if (!canView(order, req.user!)) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  if (!order.driverId) {
    res.status(404).json({ error: "No driver assigned yet" });
    return;
  }

  const driver = await db.query.users.findFirst({ where: eq(users.id, order.driverId) });
  if (!driver) {
    res.status(404).json({ error: "Driver not found" });
    return;
  }

  res.json({
    driverId: driver.id,
    lat: driver.currentLat,
    lng: driver.currentLng,
    updatedAt: driver.locationUpdatedAt ? driver.locationUpdatedAt.toISOString() : null,
  });
});
