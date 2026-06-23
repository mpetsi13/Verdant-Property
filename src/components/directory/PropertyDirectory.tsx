"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import DirectoryFeedCard from "@/components/directory/DirectoryFeedCard";
import DirectoryFilterRibbon from "@/components/directory/DirectoryFilterRibbon";
import DirectorySidebar from "@/components/directory/DirectorySidebar";
import ValuationModal from "@/components/valuation/ValuationModal";
import { useTranslations } from "@/context/LocaleContext";
import {
  DEFAULT_DIRECTORY_FILTERS,
  filterDirectoryProperties,
  type DirectoryFilters,
} from "@/lib/directory";
import { properties } from "@/lib/properties";

const DirectoryMapCanvas = dynamic(
  () => import("@/components/directory/DirectoryMapCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[20rem] items-center justify-center bg-ivory text-sm text-charcoal/40">
        Loading map…
      </div>
    ),
  },
);

export default function PropertyDirectory() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const isRent = mode === "rent";
  const { t } = useTranslations();

  const [filters, setFilters] = useState<DirectoryFilters>(
    DEFAULT_DIRECTORY_FILTERS,
  );
  const [activePropertyId, setActivePropertyId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"feed" | "map">("feed");
  const density = 1;
  const [valuationOpen, setValuationOpen] = useState(false);
  const [prevIsRent, setPrevIsRent] = useState<boolean>(isRent);

  if (isRent !== prevIsRent) {
    setFilters((prev) => ({ ...prev, priceRange: "any" }));
    setPrevIsRent(isRent);
  }

  const filteredProperties = useMemo(
    () => filterDirectoryProperties(properties, filters, isRent),
    [filters, isRent],
  );

  function handleSelectProperty(id: string) {
    setActivePropertyId(id);
    setViewMode("feed");
    setTimeout(() => {
      document
        .getElementById(`property-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 200);
  }

  const locationTitle = isRent ? t("directory.rentTitle") : t("directory.buyTitle");
  const listingLabel =
    filteredProperties.length === 1
      ? t("directory.listing")
      : t("directory.listings");

  const getGridClass = (d: number) => {
    if (d === 1) {
      return "grid grid-cols-1 max-w-5xl mx-auto gap-y-12 lg:gap-y-16 py-6 lg:py-10";
    }
    return "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-12 lg:gap-y-16 py-8";
  };

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col bg-alabaster pt-0">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/10 bg-alabaster px-6 py-6 lg:px-10 shrink-0">
        <div>
          <h2 className="font-serif text-xl font-light leading-tight text-charcoal lg:text-2xl">
            {locationTitle}
          </h2>
          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.15em] text-charcoal/40">
            {filteredProperties.length} {listingLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setViewMode(viewMode === "feed" ? "map" : "feed")}
          className="cursor-pointer rounded-full border border-charcoal/10 bg-ivory px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal shadow-sm transition-all duration-300 hover:bg-charcoal hover:text-alabaster"
        >
          {viewMode === "feed" ? t("directory.mapView") : t("directory.feedView")}
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        {viewMode === "feed" ? (
          <div className="h-full overflow-y-auto px-6 lg:px-10">
            <div className="mx-auto max-w-[1600px] py-6">
              <div className="items-start lg:grid lg:grid-cols-3 lg:gap-8">
                <div className="flex flex-col lg:col-span-2">
                  <DirectoryFilterRibbon
                    filters={filters}
                    onChange={setFilters}
                    isRent={isRent}
                  />

                  <div className={getGridClass(density)}>
                    {filteredProperties.length === 0 ? (
                      <p className="py-16 text-sm text-charcoal/50">
                        {t("directory.noResults")}
                      </p>
                    ) : (
                      filteredProperties.map((property) => (
                        <DirectoryFeedCard
                          key={property.id}
                          property={property}
                          isActive={activePropertyId === property.id}
                          onHover={() => setActivePropertyId(property.id)}
                          onLeave={() => setActivePropertyId(null)}
                          density={density}
                          isRent={isRent}
                        />
                      ))
                    )}
                  </div>
                </div>

                <div className="mt-6 h-fit pb-12 lg:sticky lg:top-24 lg:col-span-1 lg:mt-0">
                  <DirectorySidebar isRent={isRent} />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[calc(100dvh-12rem)] min-h-[20rem] w-full">
            <DirectoryMapCanvas
              properties={filteredProperties}
              activePropertyId={activePropertyId}
              onSelectProperty={handleSelectProperty}
              isRent={isRent}
            />
          </div>
        )}
      </div>

      <ValuationModal
        isOpen={valuationOpen}
        onClose={() => setValuationOpen(false)}
      />
    </div>
  );
}
