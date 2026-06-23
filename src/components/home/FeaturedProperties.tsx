"use client";

import Link from "next/link";
import PropertyCard from "@/components/property/PropertyCard";
import { useTranslations } from "@/context/LocaleContext";
import { getFeaturedProperties } from "@/lib/properties";

export default function FeaturedProperties() {
  const { t } = useTranslations();
  const featured = getFeaturedProperties(6);

  return (
    <section
      id="properties"
      className="border-b border-[#0f1115]/10 bg-[#F4F2EE] px-6 py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl font-light text-[#0f1115] lg:text-3xl">
            {t("featured.title")}
          </h2>
          <Link
            href="/properties"
            className="text-[10px] font-semibold uppercase tracking-widest text-[#0f1115]/60 transition-colors hover:text-[#9C8466]"
          >
            {t("featured.viewAll")} &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} columns={3} />
          ))}
        </div>
      </div>
    </section>
  );
}
