import { Router } from "express";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "../db.js";
import { users } from "@delivery/shared";
import { registerSchema, loginSchema } from "@delivery/shared";
import { signToken, authMiddleware } from "../auth.js";
import type { AuthUserDTO } from "@delivery/shared";

export const authRouter = Router();

function toAuthUserDTO(user: {
  id: number;
  name: string;
  phone: string;
  role: "customer" | "driver" | "admin";
}): AuthUserDTO {
  return { id: user.id, name: user.name, phone: user.phone, role: user.role };
}

authRouter.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }
  const { name, phone, password, role } = parsed.data;

  const existing = await db.query.users.findFirst({
    where: eq(users.phone, phone),
  });
  if (existing) {
    res.status(409).json({ error: "Phone number already registered" });
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [created] = await db
    .insert(users)
    .values({ name, phone, passwordHash, role })
    .returning();

  const token = signToken({ id: created.id, role: created.role });
  res.status(201).json({ token, user: toAuthUserDTO(created) });
});

authRouter.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid input" });
    return;
  }
  const { phone, password } = parsed.data;

  const user = await db.query.users.findFirst({
    where: eq(users.phone, phone),
  });
  if (!user) {
    res.status(401).json({ error: "Invalid phone or password" });
    return;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid phone or password" });
    return;
  }

  const token = signToken({ id: user.id, role: user.role });
  res.json({ token, user: toAuthUserDTO(user) });
});

authRouter.get("/me", authMiddleware, async (req, res) => {
  const user = await db.query.users.findFirst({
    where: eq(users.id, req.user!.id),
  });
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(toAuthUserDTO(user));
});
