import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// ── تسجيل الـ Service Worker (PWA shell) ────────────────────────────────
// vite-plugin-pwa يولّد الملف تلقائيًا عند البناء (npm run build).
// في وضع التطوير (npm run dev) هذا لا يعمل، وهذا سلوك متوقّع.
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((err) => {
      console.warn("تعذّر تسجيل service worker:", err);
    });
  });
}
