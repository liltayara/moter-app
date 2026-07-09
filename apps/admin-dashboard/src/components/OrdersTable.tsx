import React, { useEffect, useState } from "react";
import * as api from "../api";
import type { OrderDTO } from "../api";

const STATUS_LABELS: Record<string, string> = {
  pending: "بانتظار سائق",
  accepted: "تم القبول",
  picked_up: "تم الاستلام",
  in_transit: "في الطريق",
  delivered: "تم التسليم",
  cancelled: "ملغي",
};

export default function OrdersTable() {
  const [orders, setOrders] = useState<OrderDTO[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setOrders(await api.listOrders());
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر تحميل الطلبات");
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 8000);
    return () => clearInterval(interval);
  }, []);

  if (error) return <div className="error-text">{error}</div>;
  if (orders === null) return <div className="empty-state">جاري التحميل...</div>;
  if (orders.length === 0) return <div className="empty-state">لا توجد طلبات بعد.</div>;

  return (
    <div>
      {orders.map((order) => (
        <div key={order.id} className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <strong>طلب #{order.id}</strong>
            <span className={`badge badge-${order.status}`}>{STATUS_LABELS[order.status]}</span>
          </div>
          <div style={{ fontSize: 13, color: "var(--text-dim)" }}>من: {order.pickupAddress}</div>
          <div style={{ fontSize: 13, color: "var(--text-dim)" }}>إلى: {order.dropoffAddress}</div>
          <div style={{ fontSize: 12, color: "var(--text-dim)", marginTop: 8 }}>
            عميل #{order.customerId}
            {order.driverId ? ` · سائق #${order.driverId}` : " · بدون سائق بعد"}
          </div>
        </div>
      ))}
    </div>
  );
}
