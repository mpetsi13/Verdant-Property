"use client";

import Image from "next/image";
import Link from "next/link";
import { useShortlist } from "@/context/ShortlistContext";
import {
  formatPrice,
  formatRentRates,
  formatSqft,
  formatStatus,
} from "@/lib/format";
import type { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
  columns?: 2 | 3 | 4;
}

const imageSizes: Record<2 | 3 | 4, string> = {
  2: "(max-width: 768px) 100vw, 50vw",
  3: "(max-width: 768px) 100vw, 33vw",
  4: "(max-width: 768px) 50vw, 25vw",
};

export default function PropertyCard({
  property,
  columns = 3,
}: PropertyCardProps) {
  const { isShortlisted, toggleShortlist } = useShortlist();
  const shortlisted = isShortlisted(property.id);

  return (
    <article className="group">
      <div className="relative">
        <Link href="#contact" className="block">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={property.imageUrl}
              alt={property.title}
              fill
              sizes={imageSizes[columns]}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span
              className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] uppercase tracking-widest ${
                property.status === "available"
                  ? "bg-white/90 text-slate-900"
                  : "bg-slate-900/80 text-white"
              }`}
            >
              {formatStatus(property.status)}
            </span>
          </div>
        </Link>
        <label
          className="absolute right-3 top-3 flex cursor-pointer items-center gap-1.5 bg-white/90 px-2 py-1 text-[10px] uppercase tracking-widest text-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="checkbox"
            checked={shortlisted}
            onChange={() => toggleShortlist(property.id)}
            className="h-3.5 w-3.5 accent-slate-900"
            aria-label={`Compare ${property.title}`}
          />
          Compare
        </label>
      </div>
      <Link href="#contact" className="block pt-5">
        <p className="text-xs uppercase tracking-[0.15em] text-slate-600">
          {formatPrice(property.price)}
        </p>
        <h3 className="mt-2 font-serif text-lg text-slate-900 lg:text-xl">
          {property.title}
        </h3>
        <p className="mt-2 text-xs text-slate-600">
          {formatRentRates(property.rentMonthly)}
        </p>
        <p className="mt-2 text-sm text-slate-600">
          {property.beds} beds &bull; {property.baths} baths &bull;{" "}
          {formatSqft(property.saft)}
        </p>
      </Link>
    </article>
  );
}
