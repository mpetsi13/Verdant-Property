"use client";

import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getLocalizedProperty } from "@/lib/properties";
import type { Property } from "@/types/property";
import { useFormat, useLanguage } from "@/context/LocaleContext";

interface DirectoryMapCanvasProps {
  properties: Property[];
  activePropertyId: string | null;
  onSelectProperty: (id: string) => void;
  isRent: boolean;
}

function FitBounds({ properties }: { properties: Property[] }) {
  const map = useMap();

  useEffect(() => {
    if (properties.length === 0) return;
    const bounds = L.latLngBounds(
      properties.map((property) => [property.lat, property.lng]),
    );
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 12 });
  }, [map, properties]);

  return null;
}

function MapResize() {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
    const timer = window.setTimeout(() => map.invalidateSize(), 100);
    const onResize = () => map.invalidateSize();
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [map]);

  return null;
}

function createPriceIcon(label: string, isActive: boolean) {
  return L.divIcon({
    className: "",
    html: `<div style="
      background:${isActive ? "#F4F2EE" : "#0f1115"};
      color:${isActive ? "#0f1115" : "#F4F2EE"};
      border:1px solid ${isActive ? "#0f1115" : "rgba(255,255,255,0.2)"};
      border-radius:9999px;
      padding:4px 10px;
      font-size:11px;
      font-weight:500;
      letter-spacing:0.05em;
      white-space:nowrap;
      box-shadow:0 4px 12px rgba(0,0,0,0.25);
      transform:translate(-50%, -50%);
    ">${label}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

export default function DirectoryMapCanvas({
  properties,
  activePropertyId,
  onSelectProperty,
  isRent,
}: DirectoryMapCanvasProps) {
  const { language } = useLanguage();
  const { formatPriceCompact, formatRentRates } = useFormat();

  return (
    <div className="relative h-full min-h-[20rem] w-full overflow-hidden bg-ivory">
      <MapContainer
        center={[52.5, -1.5]}
        zoom={6}
        style={{ height: "100%", width: "100%", minHeight: "20rem" }}
        scrollWheelZoom
        aria-label="Property map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapResize />
        <FitBounds properties={properties} />
        {properties.map((property) => {
          const localized = getLocalizedProperty(property, language);
          const priceLabel = isRent
            ? formatRentRates(property.rentMonthly).split(" / ")[0]
            : formatPriceCompact(property.price);
          const isActive = activePropertyId === property.id;

          return (
            <Marker
              key={property.id}
              position={[property.lat, property.lng]}
              icon={createPriceIcon(priceLabel, isActive)}
              eventHandlers={{
                click: () => onSelectProperty(property.id),
              }}
            >
              <Popup>
                <div className="text-sm">
                  <p className="font-medium">{localized.title}</p>
                  <p className="text-xs text-gray-600">{property.location}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
