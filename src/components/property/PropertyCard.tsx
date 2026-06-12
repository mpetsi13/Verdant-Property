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
        <Link href={`/properties/${property.id}`} className="block cursor-pointer">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE7E2]">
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
                  ? "bg-[#F4F2EE] text-[#0f1115] border border-[#0f1115]/10"
                  : "bg-[#0f1115] text-[#F4F2EE]"
              }`}
            >
              {formatStatus(property.status)}
            </span>
          </div>
        </Link>
        <label
          className="absolute right-3 top-3 flex cursor-pointer items-center gap-1.5 bg-[#F4F2EE]/90 border border-[#0f1115]/10 px-2 py-1 text-[10px] uppercase tracking-widest text-[#0f1115]"
          onClick={(e) => e.stopPropagation()}
        >
          <input
            type="checkbox"
            checked={shortlisted}
            onChange={() => toggleShortlist(property.id)}
            className="h-3.5 w-3.5 accent-[#0f1115]"
            aria-label={`Compare ${property.title}`}
          />
          Compare
        </label>
      </div>
      <Link href={`/properties/${property.id}`} className="block pt-5 cursor-pointer">
        <p className="text-xs uppercase tracking-[0.15em] text-[#0f1115]/50 font-medium">
          {formatPrice(property.price)}
        </p>
        <h3 className="mt-2 font-serif text-lg text-[#0f1115] lg:text-xl group-hover:text-[#9C8466] transition-colors leading-tight">
          {property.title}
        </h3>
        <p className="mt-2 text-xs text-[#0f1115]/70 font-light">
          {formatRentRates(property.rentMonthly)}
        </p>
        <p className="mt-2 text-sm text-[#0f1115]/60 font-light">
          {property.beds} beds &bull; {property.baths} baths &bull;{" "}
          {formatSqft(property.saft)}
        </p>
      </Link>
    </article>
  );
}
