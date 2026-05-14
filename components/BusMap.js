"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function BusMap({ buses }) {
  return (
    <div className="mt-6">
      <MapContainer
        center={[12.9141, 74.8560]} // Mangalore
        zoom={12}
        style={{ height: "400px", width: "100%" }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {buses.map((bus) => (
          <Marker
            key={bus._id}
            position={[
              bus.latitude || 12.9141,
              bus.longitude || 74.8560
            ]}
          >
            <Popup>
              <b>{bus.route}</b>
              <br />
              Passengers: {bus.passengers}
            </Popup>
          </Marker>
        ))}

      </MapContainer>
    </div>
  );
}