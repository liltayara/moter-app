import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api";
import LocationPickerMap from "../components/LocationPickerMap";

const KHARTOUM = { lat: 15.5007, lng: 32.5599 };

export default function NewOrder() {
  const navigate = useNavigate();
  const [pickupAddress, setPickupAddress] = useState("");
  const [pickup, setPickup] = useState(KHARTOUM);
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [dropoff, setDropoff] = useState({ lat: KHARTOUM.lat + 0.02, lng: KHARTOUM.lng + 0.02 });
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const order = await api.createOrder({
        pickupAddress,
        pickupLat: pickup.lat,
        pickupLng: pickup.lng,
        dropoffAddress,
        dropoffLat: dropoff.lat,
        dropoffLng: dropoff.lng,
        notes: notes || undefined,
      });
      navigate(`/orders/${order.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إنشاء الطلب");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="screen">
      <div className="topbar">
        <h1>طلب جديد</h1>
      </div>
      <div className="content">
        <form onSubmit={onSubmit}>
          <div className="card">
            <div className="field">
              <label>عنوان الاستلام</label>
              <input value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} required />
            </div>
            <label style={{ fontSize: 13, color: "var(--text-dim)", display: "block", marginBottom: 6 }}>
              اضغط على الخريطة لتحديد نقطة الاستلام
            </label>
            <LocationPickerMap lat={pickup.lat} lng={pickup.lng} onChange={(lat, lng) => setPickup({ lat, lng })} />
          </div>

          <div className="card">
            <div className="field">
              <label>عنوان التسليم</label>
              <input value={dropoffAddress} onChange={(e) => setDropoffAddress(e.target.value)} required />
            </div>
            <label style={{ fontSize: 13, color: "var(--text-dim)", display: "block", marginBottom: 6 }}>
              اضغط على الخريطة لتحديد نقطة التسليم
            </label>
            <LocationPickerMap
              lat={dropoff.lat}
              lng={dropoff.lng}
              onChange={(lat, lng) => setDropoff({ lat, lng })}
            />
          </div>

          <div className="card">
            <div className="field">
              <label>ملاحظات (اختياري)</label>
              <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
          </div>

          {error && <div className="error-text">{error}</div>}
          <button className="btn" disabled={busy} type="submit">
            {busy ? "جاري الإرسال..." : "تأكيد الطلب"}
          </button>
        </form>
      </div>
    </div>
  );
}
