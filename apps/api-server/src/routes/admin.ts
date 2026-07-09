import { Router } from "express";
import { db } from "../db.js";
import { authMiddleware, requireRole } from "../auth.js";
import type { AuthUserDTO } from "@delivery/shared";

export const adminRouter = Router();
adminRouter.use(authMiddleware, requireRole("admin"));

// GET /api/admin/users - full user directory (customers + drivers + admins)
adminRouter.get("/users", async (_req, res) => {
  const rows = await db.query.users.findMany({
    orderBy: (u, { desc }) => desc(u.createdAt),
  });

  const dtos: AuthUserDTO[] = rows.map((u) => ({
    id: u.id,
    name: u.name,
    phone: u.phone,
    role: u.role,
  }));

  res.json(dtos);
});
