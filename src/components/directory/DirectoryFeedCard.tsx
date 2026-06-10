"use client";

import Image from "next/image";
import {
  formatPrice,
  formatRentRates,
  formatStatusUppercase,
} from "@/lib/format";
import type { Property } from "@/types/property";
import { useShortlist } from "@/context/ShortlistContext";

interface DirectoryFeedCardProps {
  property: Property;
  isActive?: boolean;
  onHover?: () => void;
  onLeave?: () => void;
  density?: number;
}

export default function DirectoryFeedCard({
  property,
  isActive = false,
  onHover,
  onLeave,
  density = 2,
}: DirectoryFeedCardProps) {
  const { isShortlisted, toggleShortlist, addToRecentlyViewed } = useShortlist();
  const isSaved = isShortlisted(property.id);

  const isD2 = density === 2;
  const isD4 = density === 4;

  const articleClasses = isD4 ? "py-3 lg:py-4" : isD2 ? "py-6 lg:py-8" : "py-10 lg:py-16";
  const imageAspect = isD4 ? "aspect-[4/3]" : "aspect-[16/10]";

  const statusClasses = isD4 ? "text-[8px] tracking-[0.1em]" : "text-[10px] tracking-[0.15em]";
  const titleClasses = isD4
    ? "text-sm lg:text-base font-semibold mt-1.5 line-clamp-1"
    : isD2
    ? "text-xl lg:text-2xl font-light mt-2"
    : "text-2xl lg:text-3xl font-light mt-3";
  const priceClasses = isD4
    ? "text-xs lg:text-sm font-semibold mt-1.5"
    : isD2
    ? "text-base lg:text-lg font-medium mt-3"
    : "text-lg lg:text-xl font-medium mt-4";
  const metaClasses = isD4
    ? "text-[8px] tracking-[0.1em] mt-2 gap-x-1.5"
    : "text-[10px] tracking-[0.15em] mt-4 gap-x-3 gap-y-1.5";
  const btnClasses = isD4
    ? "px-2 py-1.5 text-[8px] tracking-wider"
    : "px-4 py-2.5 text-[10px] tracking-[0.15em]";

  const handleMouseEnter = () => {
    if (onHover) onHover();
    addToRecentlyViewed(property.id);
  };

  return (
    <article
      className={`group transition-opacity duration-500 ${articleClasses} ${
        isActive ? "opacity-100" : "opacity-70 hover:opacity-100"
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onLeave}
      id={`property-${property.id}`}
    >
      <div className={`relative ${imageAspect} overflow-hidden`}>
        <Image
          src={property.imageUrl}
          alt={property.title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Heart save button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleShortlist(property.id);
          }}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-sm text-white transition-all duration-300 hover:scale-110 hover:bg-black/40 cursor-pointer animate-fade-in"
          aria-label={isSaved ? "Remove from saved" : "Save property"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={isSaved ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            className="transition-colors duration-300"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className={isD4 ? "mt-4" : "mt-6 lg:mt-8"}>
        <p className={`${statusClasses} uppercase text-slate-400 font-medium`}>
          {formatStatusUppercase(property.status)}
        </p>
        <h3 className={`font-serif text-slate-900 leading-tight tracking-wide ${titleClasses}`}>
          {property.title}
        </h3>
        <p className={`font-serif text-slate-900 tracking-wide ${priceClasses}`}>
          {formatRentRates(property.rentMonthly)}
        </p>
        <div className={`flex flex-wrap items-center uppercase text-slate-400 font-medium ${metaClasses}`}>
          <span>{property.location}</span>
          <span>•</span>
          <span>{property.beds} {property.beds === 1 ? "Bed" : "Beds"}</span>
          <span>•</span>
          <span>{property.baths} {property.baths === 1 ? "Bath" : "Baths"}</span>
          <span>•</span>
          <span>{formatPrice(property.price)}</span>
        </div>

        {/* Contact actions */}
        <div className={`flex gap-3 ${isD4 ? "mt-3" : "mt-6"}`}>
          <a
            href="tel:+442079460192"
            onClick={(e) => e.stopPropagation()}
            className={`flex-1 border border-[#0f1115]/10 bg-transparent text-center font-semibold uppercase text-[#0f1115] transition-all duration-300 hover:bg-[#0f1115] hover:text-[#faf9f6] cursor-pointer ${btnClasses}`}
          >
            Call
          </a>
          <a
            href={`mailto:advisor@verdantproperty.com?subject=Inquiry: ${encodeURIComponent(property.title)}`}
            onClick={(e) => e.stopPropagation()}
            className={`flex-1 border border-[#0f1115]/10 bg-transparent text-center font-semibold uppercase text-[#0f1115] transition-all duration-300 hover:bg-[#0f1115] hover:text-[#faf9f6] cursor-pointer ${btnClasses}`}
          >
            Email Advisor
          </a>
        </div>
      </div>
    </article>
  );
}
