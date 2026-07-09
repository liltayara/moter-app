import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import * as api from "../api";
import type { OrderDTO } from "../api";
import TrackingMap from "../components/TrackingMap";

const STATUS_LABELS: Record<string, string> = {
  pending: "بانتظار سائق",
  accepted: "تم القبول - السائق في الطريق للاستلام",
  picked_up: "تم استلام الطلب",
  in_transit: "السائق في الطريق إليك",
  delivered: "تم التسليم",
  cancelled: "ملغي",
};

export default function OrderTracking() {
  const { id } = useParams();
  const orderId = Number(id);
  const [order, setOrder] = useState<OrderDTO | null>(null);
  const [driverLoc, setDriverLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const o = await api.getOrder(orderId);
      setOrder(o);

      if (o.driverId) {
        const loc = await api.getOrderDriverLocation(orderId).catch(() => null);
        if (loc && loc.lat != null && loc.lng != null) {
          setDriverLoc({ lat: loc.lat, lng: loc.lng });
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر تحميل الطلب");
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (error) return <div className="empty-state">{error}</div>;
  if (!order) return <div className="empty-state">جاري التحميل...</div>;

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
          driver={driverLoc}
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
      </div>
    </div>
  );
}
