import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "" makes the built assets use relative paths, which is required
// when the dist/ folder is loaded from a Capacitor "capacitor://" origin
// instead of served from the domain root.
export default defineConfig({
  base: "",
  plugins: [react()],
  server: { port: 5173 },
});
