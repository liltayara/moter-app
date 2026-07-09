import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../api";
import type { OrderDTO } from "../api";
import { useAuth } from "../auth-context";

const STATUS_LABELS: Record<string, string> = {
  pending: "متاح",
  accepted: "تم القبول",
  picked_up: "تم الاستلام",
  in_transit: "في الطريق",
  delivered: "تم التسليم",
  cancelled: "ملغي",
};

export default function AvailableOrders() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<OrderDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [acceptingId, setAcceptingId] = useState<number | null>(null);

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
    const interval = setInterval(load, 6000);
    return () => clearInterval(interval);
  }, []);

  async function accept(id: number) {
    setAcceptingId(id);
    try {
      await api.acceptOrder(id);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر قبول الطلب");
    } finally {
      setAcceptingId(null);
    }
  }

  const myActive = orders?.filter(
    (o) => o.driverId === user?.id && !["delivered", "cancelled"].includes(o.status),
  );
  const available = orders?.filter((o) => o.status === "pending");

  return (
    <div className="screen">
      <div className="topbar">
        <h1>Wasel · {user?.name}</h1>
        <button className="link-btn" onClick={logout}>
          خروج
        </button>
      </div>
      <div className="content">
        {error && <div className="error-text">{error}</div>}

        {!!myActive?.length && (
          <>
            <h3 style={{ color: "var(--text-dim)", fontSize: 14 }}>توصيلتك الحالية</h3>
            {myActive.map((order) => (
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
                <div style={{ fontSize: 13, color: "var(--text-dim)" }}>إلى: {order.dropoffAddress}</div>
              </Link>
            ))}
          </>
        )}

        <h3 style={{ color: "var(--text-dim)", fontSize: 14, marginTop: 18 }}>طلبات متاحة</h3>
        {orders === null && <div className="empty-state">جاري التحميل...</div>}
        {available?.length === 0 && <div className="empty-state">ما فيه طلبات متاحة حالياً.</div>}
        {available?.map((order) => (
          <div key={order.id} className="card">
            <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 4 }}>
              من: {order.pickupAddress}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-dim)", marginBottom: 12 }}>
              إلى: {order.dropoffAddress}
            </div>
            <button className="btn" disabled={acceptingId === order.id} onClick={() => accept(order.id)}>
              {acceptingId === order.id ? "..." : "قبول الطلب"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
