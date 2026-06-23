"use client";

import Image from "next/image";
import Link from "next/link";
import { useFormat, useLanguage, useTranslations } from "@/context/LocaleContext";
import { useShortlist } from "@/context/ShortlistContext";
import { getLocalizedProperty, getPropertyImageUrl } from "@/lib/properties";
import type { Property } from "@/types/property";

interface DirectoryFeedCardProps {
  property: Property;
  isActive?: boolean;
  onHover?: () => void;
  onLeave?: () => void;
  density?: number;
  isRent?: boolean;
}

export default function DirectoryFeedCard({
  property,
  isActive = false,
  onHover,
  onLeave,
  density = 1,
  isRent = false,
}: DirectoryFeedCardProps) {
  const baseId = property.id;
  const { language } = useLanguage();
  const { t } = useTranslations();
  const { formatPrice, formatRentRates, formatStatusUppercase, formatSqft, formatBedrooms } =
    useFormat();
  const localized = getLocalizedProperty(property, language);
  const { isShortlisted, toggleShortlist, addToRecentlyViewed } = useShortlist();
  const isSaved = isShortlisted(baseId);

  const handleMouseEnter = () => {
    if (onHover) onHover();
    addToRecentlyViewed(baseId);
  };

  const statusLabel = formatStatusUppercase(property.status);
  const priceDisplay = isRent
    ? formatRentRates(property.rentMonthly)
    : formatPrice(property.price);

  if (density === 1) {
    // 1-Column Editorial Layout (Side-by-Side split layout on desktop)
    return (
      <article
        className={`group py-10 lg:py-16 transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-90 hover:opacity-100"
        }`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={onLeave}
        id={`property-${property.id}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column — Lookbook Image */}
          <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
            <Link href={`/properties/${baseId}`} className="block h-full w-full cursor-pointer">
              <Image
                src={getPropertyImageUrl(property)}
                alt={localized.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </Link>
            {/* Heart Save Button */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleShortlist(baseId);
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

          {/* Right Column — Content-Rich Editorial Data Block */}
          <div className="flex flex-col justify-between min-h-[300px]">
            <div>
              <p className="tracking-[0.15em] text-[10px] uppercase text-[#0f1115]/50 font-medium">
                {statusLabel}
              </p>
              <Link href={`/properties/${baseId}`} className="block hover:opacity-80 transition-opacity cursor-pointer">
                <h3 className="mt-3 font-serif text-2xl lg:text-3xl text-[#0f1115] font-light leading-tight tracking-wide hover:text-[#9C8466] transition-colors">
                  {localized.title}
                </h3>
              </Link>
              <p className="mt-3 font-serif text-lg lg:text-xl text-[#0f1115] font-medium tracking-wide">
                {priceDisplay}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] uppercase tracking-[0.15em] text-[#0f1115]/50 font-medium">
                <span>{property.location}</span>
                <span>•</span>
                <span>{formatBedrooms(property.beds)}</span>
                <span>•</span>
                <span>{property.baths} {t("directory.baths")}</span>
                <span>•</span>
                <span>{formatSqft(property.sqft)}</span>
                {!isRent && property.tenure && (
                  <>
                    <span>•</span>
                    <span className="text-[#9C8466] font-semibold">{property.tenure}</span>
                  </>
                )}
              </div>

              <p className="mt-4 text-[#0f1115]/75 text-sm font-light leading-relaxed line-clamp-3 lg:line-clamp-4">
                {localized.description}
              </p>
            </div>

            {/* Bottom-anchored Action Buttons */}
            <div className="flex gap-3 mt-6 lg:mt-8">
              <a
                href="tel:+442079460192"
                onClick={(e) => e.stopPropagation()}
                className="flex-1 bg-[#0F1115] border border-[#0F1115] text-center font-semibold uppercase text-white hover:text-[#0F1115] px-4 py-2.5 text-[10px] tracking-widest transition-all duration-300 hover:bg-[#9C8466] hover:border-[#9C8466] cursor-pointer"
              >
                CALL
              </a>
              <a
                href={`mailto:enquiries@verdantproperty.co.uk?subject=Inquiry: ${encodeURIComponent(localized.title)}`}
                onClick={(e) => e.stopPropagation()}
                className="flex-1 bg-[#0F1115] border border-[#0F1115] text-center font-semibold uppercase text-white hover:text-[#0F1115] px-4 py-2.5 text-[10px] tracking-widest transition-all duration-300 hover:bg-[#9C8466] hover:border-[#9C8466] cursor-pointer"
              >
                EMAIL
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Density 2: 2-Column Balanced Grid Layout (Visual focus on imagery)
  return (
    <article
      className={`group py-6 lg:py-8 transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onLeave}
      id={`property-${property.id}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE7E2]">
        <Link href={`/properties/${baseId}`} className="block h-full w-full cursor-pointer">
          <Image
            src={getPropertyImageUrl(property)}
            alt={localized.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Heart save button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleShortlist(baseId);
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

      <div className="mt-4">
        <Link href={`/properties/${baseId}`} className="block hover:opacity-80 transition-opacity cursor-pointer">
          <h3 className="font-serif text-xl text-[#0f1115] font-light leading-tight tracking-wide hover:text-[#9C8466] transition-colors">
            {localized.title}
          </h3>
        </Link>
        <p className="mt-1.5 font-serif text-base text-[#0f1115] font-medium tracking-wide">
          {priceDisplay}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#0f1115]/50 font-medium">
          {property.location} {!isRent && property.tenure && `• ${property.tenure}`}
        </p>
      </div>
    </article>
  );
}
