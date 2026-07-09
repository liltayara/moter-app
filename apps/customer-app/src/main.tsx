import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import "./leaflet-icon-fix";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./auth-context";

// HashRouter (not BrowserRouter) is used deliberately: once this app is
// wrapped with Capacitor and loaded from a "capacitor://" origin, there is
// no server to handle deep-link paths on refresh - hash-based routes
// (#/orders/5) always resolve correctly because they never hit the "server".
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>,
);
