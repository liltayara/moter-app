// One-time script to create the first admin account, since admins are not
// allowed to self-register through /api/auth/register.
//
// Usage:
//   pnpm --filter @delivery/api-server seed
//
// Then log in to admin-dashboard with phone "0000" and password "admin123"
// (change the password immediately after logging in — this is only a seed).

import "dotenv/config";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, pool } from "./db.js";
import { users } from "@delivery/shared";

async function main() {
  const phone = "0000";
  const password = "admin123";

  const existing = await db.query.users.findFirst({ where: eq(users.phone, phone) });
  if (existing) {
    console.log(`Admin with phone ${phone} already exists (id=${existing.id}). Nothing to do.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const [created] = await db
    .insert(users)
    .values({ name: "Admin", phone, passwordHash, role: "admin" })
    .returning();

  console.log("Created admin user:");
  console.log(`  phone:    ${created.phone}`);
  console.log(`  password: ${password}`);
  console.log("Log in with these credentials in admin-dashboard, then change the password.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
