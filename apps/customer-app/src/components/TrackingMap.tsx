import React from "react";
import { MapContainer, TileLayer, Marker, CircleMarker, Polyline, useMap } from "react-leaflet";

interface Props {
  pickup: { lat: number; lng: number };
  dropoff: { lat: number; lng: number };
  driver: { lat: number; lng: number } | null;
}

function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  React.useEffect(() => {
    if (points.length > 1) {
      map.fitBounds(points, { padding: [30, 30] });
    }
  }, [JSON.stringify(points)]);
  return null;
}

export default function TrackingMap({ pickup, dropoff, driver }: Props) {
  const points: [number, number][] = [
    [pickup.lat, pickup.lng],
    [dropoff.lat, dropoff.lng],
  ];
  if (driver) points.push([driver.lat, driver.lng]);

  return (
    <div className="map-wrap">
      <MapContainer center={[pickup.lat, pickup.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[pickup.lat, pickup.lng]} />
        <Marker position={[dropoff.lat, dropoff.lng]} />
        {driver && (
          <>
            <CircleMarker
              center={[driver.lat, driver.lng]}
              radius={9}
              pathOptions={{ color: "#00e5c7", fillColor: "#00e5c7", fillOpacity: 0.9 }}
            />
            <Polyline
              positions={[[driver.lat, driver.lng], [dropoff.lat, dropoff.lng]]}
              pathOptions={{ color: "#7c5cff", weight: 3, dashArray: "6 8" }}
            />
          </>
        )}
        <FitBounds points={points} />
      </MapContainer>
    </div>
  );
}
