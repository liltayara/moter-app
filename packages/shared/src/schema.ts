import {
  pgTable,
  serial,
  text,
  varchar,
  pgEnum,
  timestamp,
  doublePrecision,
  integer,
} from "drizzle-orm/pg-core";

// ---------------------------------------------------------------------------
// Enums
// ---------------------------------------------------------------------------

export const roleEnum = pgEnum("role", ["customer", "driver", "admin"]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending", // created by customer, waiting for a driver
  "accepted", // a driver accepted it
  "picked_up", // driver picked up the item
  "in_transit", // driver is on the way to dropoff
  "delivered", // completed
  "cancelled",
]);

// ---------------------------------------------------------------------------
// Tables
// ---------------------------------------------------------------------------

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  phone: varchar("phone", { length: 32 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: roleEnum("role").notNull().default("customer"),

  // Only meaningful when role = 'driver'. Updated periodically while the
  // driver app is open so customers/admin can see live position.
  currentLat: doublePrecision("current_lat"),
  currentLng: doublePrecision("current_lng"),
  locationUpdatedAt: timestamp("location_updated_at"),

  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),

  customerId: integer("customer_id")
    .notNull()
    .references(() => users.id),
  driverId: integer("driver_id").references(() => users.id),

  pickupAddress: text("pickup_address").notNull(),
  pickupLat: doublePrecision("pickup_lat").notNull(),
  pickupLng: doublePrecision("pickup_lng").notNull(),

  dropoffAddress: text("dropoff_address").notNull(),
  dropoffLat: doublePrecision("dropoff_lat").notNull(),
  dropoffLng: doublePrecision("dropoff_lng").notNull(),

  notes: text("notes"),

  status: orderStatusEnum("status").notNull().default("pending"),

  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
