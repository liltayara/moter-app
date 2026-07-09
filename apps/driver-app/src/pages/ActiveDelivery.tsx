import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import * as api from "../api";
import type { OrderDTO } from "../api";
import TrackingMap from "../components/TrackingMap";

const STATUS_LABELS: Record<string, string> = {
  pending: "بانتظار سائق",
  accepted: "تم القبول",
  picked_up: "تم الاستلام",
  in_transit: "في الطريق للتسليم",
  delivered: "تم التسليم",
  cancelled: "ملغي",
};

// Mirrors the server's ALLOWED_TRANSITIONS - keep in sync with
// apps/api-server/src/routes/orders.ts. The server re-validates regardless,
// this is just so the driver only sees buttons that will actually succeed.
const NEXT_STATUS: Record<string, { status: string; label: string } | null> = {
  accepted: { status: "picked_up", label: "تأكيد الاستلام" },
  picked_up: { status: "in_transit", label: "بدء التوصيل" },
  in_transit: { status: "delivered", label: "تأكيد التسليم" },
  delivered: null,
  cancelled: null,
  pending: null,
};

export default function ActiveDelivery() {
  const { id } = useParams();
  const navigate = useNavigate();
  const orderId = Number(id);
  const [order, setOrder] = useState<OrderDTO | null>(null);
  const [myLoc, setMyLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const o = await api.getOrder(orderId);
      setOrder(o);
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر تحميل الطلب");
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 6000);
    return () => clearInterval(interval);
  }, [orderId]);

  // Broadcast this driver's real device location to the server every few
  // seconds while a delivery is active, so the customer/admin apps see it live.
  useEffect(() => {
    if (!navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMyLoc(loc);
        api.updateMyLocation(loc).catch(() => {
          /* best-effort - a missed update isn't fatal, the next one will land */
        });
      },
      () => {
        /* location permission denied or unavailable - map just won't show driver dot */
      },
      { enableHighAccuracy: true, maximumAge: 5000 },
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  async function advance() {
    if (!order) return;
    const next = NEXT_STATUS[order.status];
    if (!next) return;
    setBusy(true);
    try {
      const updated = await api.updateOrderStatus(order.id, { status: next.status as never });
      setOrder(updated);
      if (updated.status === "delivered") navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر تحديث الحالة");
    } finally {
      setBusy(false);
    }
  }

  if (error) return <div className="empty-state">{error}</div>;
  if (!order) return <div className="empty-state">جاري التحميل...</div>;

  const next = NEXT_STATUS[order.status];

  return (
    <div className="screen">
      <div className="topbar">
        <Link to="/" className="link-btn">
          ← رجوع
        </Link>
        <h1>طلب #{order.id}</h1>
        <span />
      </div>
      <div className="content">
        <div className="card">
          <span className={`badge badge-${order.status}`}>{STATUS_LABELS[order.status]}</span>
        </div>

        <TrackingMap
          pickup={{ lat: order.pickupLat, lng: order.pickupLng }}
          dropoff={{ lat: order.dropoffLat, lng: order.dropoffLng }}
          driver={myLoc}
        />

        <div className="card">
          <div style={{ marginBottom: 8 }}>
            <strong>من: </strong>
            {order.pickupAddress}
          </div>
          <div>
            <strong>إلى: </strong>
            {order.dropoffAddress}
          </div>
          {order.notes && (
            <div style={{ marginTop: 8, color: "var(--text-dim)" }}>ملاحظات: {order.notes}</div>
          )}
        </div>

        {error && <div className="error-text">{error}</div>}

        {next && (
          <button className="btn" disabled={busy} onClick={advance}>
            {busy ? "..." : next.label}
          </button>
        )}
      </div>
    </div>
  );
}
