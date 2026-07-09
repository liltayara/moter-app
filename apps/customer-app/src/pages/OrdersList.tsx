import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../api";
import type { OrderDTO } from "../api";
import { useAuth } from "../auth-context";

const STATUS_LABELS: Record<string, string> = {
  pending: "بانتظار سائق",
  accepted: "تم القبول",
  picked_up: "تم الاستلام",
  in_transit: "في الطريق",
  delivered: "تم التسليم",
  cancelled: "ملغي",
};

export default function OrdersList() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<OrderDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const rows = await api.listOrders();
      setOrders(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر تحميل الطلبات");
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="screen">
      <div className="topbar">
        <h1>Wasel · {user?.name}</h1>
        <button className="link-btn" onClick={logout}>
          خروج
        </button>
      </div>
      <div className="content">
        <Link to="/new" className="btn" style={{ display: "block", textAlign: "center", marginBottom: 18 }}>
          + طلب جديد
        </Link>

        {error && <div className="error-text">{error}</div>}

        {orders === null && !error && <div className="empty-state">جاري التحميل...</div>}

        {orders?.length === 0 && (
          <div className="empty-state">ما عندك طلبات بعد. اضغط "طلب جديد" فوق.</div>
        )}

        {orders?.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="card"
            style={{ display: "block", textDecoration: "none", color: "inherit" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <strong>طلب #{order.id}</strong>
              <span className={`badge badge-${order.status}`}>{STATUS_LABELS[order.status]}</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--text-dim)" }}>من: {order.pickupAddress}</div>
            <div style={{ fontSize: 13, color: "var(--text-dim)" }}>إلى: {order.dropoffAddress}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
