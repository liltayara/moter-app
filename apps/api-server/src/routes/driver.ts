import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { users } from "@delivery/shared";
import { updateLocationSchema } from "@delivery/shared";
import { authMiddleware, requireRole } from "../auth.js";

export const driverRouter = Router();
driverRouter.use(authMiddleware, requireRole("driver"));

// PATCH /api/driver/location - the driver app calls this every few seconds
// while a delivery is active, so customers/admin can see live position.
driverRouter.patch("/location", async (req, res) => {
  const parsed = updateLocationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }

  await db
    .update(users)
    .set({
      currentLat: parsed.data.lat,
      currentLng: parsed.data.lng,
      locationUpdatedAt: new Date(),
    })
    .where(eq(users.id, req.user!.id));

  res.json({ ok: true });
});
