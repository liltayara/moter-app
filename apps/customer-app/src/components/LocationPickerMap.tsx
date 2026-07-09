import React from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

interface Props {
  lat: number;
  lng: number;
  onChange: (lat: number, lng: number) => void;
}

function ClickHandler({ onChange }: { onChange: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onChange(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

// Default center: Khartoum, Sudan. Tapping anywhere on the map moves the pin.
export default function LocationPickerMap({ lat, lng, onChange }: Props) {
  return (
    <div className="map-wrap">
      <MapContainer center={[lat, lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} />
        <ClickHandler onChange={onChange} />
      </MapContainer>
    </div>
  );
}
