import "dotenv/config";
import express from "express";
import cors from "cors";
import { authRouter } from "./routes/auth.js";
import { ordersRouter } from "./routes/orders.js";
import { driverRouter } from "./routes/driver.js";
import { adminRouter } from "./routes/admin.js";

const app = express();

// Native-wrapped apps (Capacitor) send requests from a "capacitor://" or
// "file://" origin, and the three web apps are each on their own domain -
// so we allow all origins rather than trying to hardcode a list.
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "delivery-platform-api" });
});

app.use("/api/auth", authRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/driver", driverRouter);
app.use("/api/admin", adminRouter);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => {
  console.log(`api-server listening on http://localhost:${port}`);
});
