"use client";

import Image from "next/image";
import Link from "next/link";
import { useFormat, useLanguage, useTranslations } from "@/context/LocaleContext";
import { useShortlist } from "@/context/ShortlistContext";
import { getLocalizedProperty, getPropertyImageUrl } from "@/lib/properties";
import type { Property } from "@/types/property";

interface PropertyCardProps {
  property: Property;
  columns?: 2 | 3 | 4;
  isRent?: boolean;
}

const imageSizes: Record<2 | 3 | 4, string> = {
  2: "(max-width: 768px) 100vw, 50vw",
  3: "(max-width: 768px) 100vw, 33vw",
  4: "(max-width: 768px) 50vw, 25vw",
};

export default function PropertyCard({
  property,
  columns = 3,
  isRent = property.listingMode === "rent",
}: PropertyCardProps) {
  const { language } = useLanguage();
  const { t } = useTranslations();
  const { formatPrice, formatRentRates, formatSqft, formatStatus, formatBedrooms } =
    useFormat();
  const localized = getLocalizedProperty(property, language);
  const { isShortlisted, toggleShortlist } = useShortlist();
  const shortlisted = isShortlisted(property.id);

  const priceDisplay = isRent
    ? formatRentRates(property.rentMonthly)
    : formatPrice(property.price);

  return (
    <article className="group">
      <div className="relative">
        <Link href={`/properties/${property.id}`} className="block cursor-pointer">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE7E2]">
            <Image
              src={getPropertyImageUrl(property)}
              alt={localized.title}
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
            aria-label={`${t("directory.compare")} ${localized.title}`}
          />
          {t("directory.compare")}
        </label>
      </div>
      <Link href={`/properties/${property.id}`} className="block pt-5 cursor-pointer">
        <p className="text-xs uppercase tracking-[0.15em] text-[#0f1115]/50 font-medium">
          {priceDisplay}
        </p>
        <h3 className="mt-2 font-serif text-lg text-[#0f1115] lg:text-xl group-hover:text-[#9C8466] transition-colors leading-tight">
          {localized.title}
        </h3>
        <p className="mt-2 text-sm text-[#0f1115]/60 font-light">
          {property.location} &bull; {formatBedrooms(property.beds)} &bull;{" "}
          {property.baths} {t("directory.baths")} &bull; {formatSqft(property.sqft)}
        </p>
      </Link>
    </article>
  );
}
