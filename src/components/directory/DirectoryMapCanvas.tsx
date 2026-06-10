"use client";

import { formatPriceCompact } from "@/lib/format";
import { getMapPosition } from "@/lib/directory";
import type { Property } from "@/types/property";

interface DirectoryMapCanvasProps {
  properties: Property[];
  activePropertyId: string | null;
  onSelectProperty: (id: string) => void;
}

export default function DirectoryMapCanvas({
  properties,
  activePropertyId,
  onSelectProperty,
}: DirectoryMapCanvasProps) {
  return (
    <div
      className="relative h-full min-h-[20rem] w-full overflow-hidden bg-[#0f1115]"
      aria-label="Property map"
    >
      {/* Muted map canvas texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0f1115] via-[#161920] to-[#0a0c0e]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0c0e]/60 via-transparent to-black/20"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute left-6 top-6 z-10">
        <p className="tracking-[0.2em] text-[9px] uppercase text-white/20">
          London & Home Counties
        </p>
      </div>

      {properties.map((property) => {
        const position = getMapPosition(property.id);
        const isActive = activePropertyId === property.id;

        return (
          <button
            key={property.id}
            type="button"
            onClick={() => onSelectProperty(property.id)}
            className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-[11px] tracking-wider font-light transition-all duration-300 hover:scale-110 hover:border-white/30 cursor-pointer backdrop-blur-md ${
              isActive
                ? "bg-white text-[#0f1115] border border-white scale-110 font-normal shadow-lg shadow-white/10"
                : "bg-[#161920]/80 border border-white/10 text-white"
            }`}
            style={{ top: position.top, left: position.left }}
            aria-label={`${property.title}, ${formatPriceCompact(property.price)}`}
          >
            {formatPriceCompact(property.price)}
          </button>
        );
      })}
    </div>
  );
}
