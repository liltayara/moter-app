import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./auth-context";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OrdersList from "./pages/OrdersList";
import NewOrder from "./pages/NewOrder";
import OrderTracking from "./pages/OrderTracking";

function RequireAuth({ children }: { children: React.ReactElement }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="empty-state">جاري التحميل...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <RequireAuth>
            <OrdersList />
          </RequireAuth>
        }
      />
      <Route
        path="/new"
        element={
          <RequireAuth>
            <NewOrder />
          </RequireAuth>
        }
      />
      <Route
        path="/orders/:id"
        element={
          <RequireAuth>
            <OrderTracking />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
