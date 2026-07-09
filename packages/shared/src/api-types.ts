import { z } from "zod";

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export const registerSchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(6).max(32),
  password: z.string().min(6).max(128),
  role: z.enum(["customer", "driver"]), // admins are seeded manually, not self-registered
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  phone: z.string().min(6).max(32),
  password: z.string().min(1),
});
export type LoginInput = z.infer<typeof loginSchema>;

export interface AuthUserDTO {
  id: number;
  name: string;
  phone: string;
  role: "customer" | "driver" | "admin";
}

export interface LoginResponse {
  token: string;
  user: AuthUserDTO;
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export const createOrderSchema = z.object({
  pickupAddress: z.string().min(3),
  pickupLat: z.number(),
  pickupLng: z.number(),
  dropoffAddress: z.string().min(3),
  dropoffLat: z.number(),
  dropoffLng: z.number(),
  notes: z.string().max(500).optional(),
});
export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const updateOrderStatusSchema = z.object({
  status: z.enum(["accepted", "picked_up", "in_transit", "delivered", "cancelled"]),
});
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;

export const updateLocationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
});
export type UpdateLocationInput = z.infer<typeof updateLocationSchema>;

export type OrderStatus =
  | "pending"
  | "accepted"
  | "picked_up"
  | "in_transit"
  | "delivered"
  | "cancelled";

export interface OrderDTO {
  id: number;
  customerId: number;
  driverId: number | null;
  pickupAddress: string;
  pickupLat: number;
  pickupLng: number;
  dropoffAddress: string;
  dropoffLat: number;
  dropoffLng: number;
  notes: string | null;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface DriverLocationDTO {
  driverId: number;
  lat: number | null;
  lng: number | null;
  updatedAt: string | null;
}
