"use client";

import { useMemo, useState } from "react";
import DirectoryFeedCard from "@/components/directory/DirectoryFeedCard";
import DirectoryFilterRibbon from "@/components/directory/DirectoryFilterRibbon";
import DirectoryMapCanvas from "@/components/directory/DirectoryMapCanvas";
import {
  DEFAULT_DIRECTORY_FILTERS,
  filterDirectoryProperties,
  type DirectoryFilters,
} from "@/lib/directory";
import { properties } from "@/lib/properties";

export default function PropertyDirectory() {
  const [filters, setFilters] = useState<DirectoryFilters>(
    DEFAULT_DIRECTORY_FILTERS
  );
  const [activePropertyId, setActivePropertyId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"feed" | "map">("feed");
  const [density, setDensity] = useState<number>(2);

  const filteredProperties = useMemo(
    () => filterDirectoryProperties(properties, filters),
    [filters]
  );

  function handleSelectProperty(id: string) {
    setActivePropertyId(id);
    setViewMode("feed");
    // Let the view state update and render the feed before scrolling
    setTimeout(() => {
      document
        .getElementById(`property-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 200);
  }

  let locationTitle = "Properties in London & Home Counties";
  if (filters.propertyType !== "all") {
    const typeLabel =
      filters.propertyType.charAt(0).toUpperCase() +
      filters.propertyType.slice(1) +
      "s";
    locationTitle = `${typeLabel} in London & Home Counties`;
  }

  const getGridClass = (d: number) => {
    if (d === 1) {
      return "grid grid-cols-1 max-w-4xl mx-auto gap-y-4 py-6";
    }
    if (d === 2) {
      return "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-12 lg:gap-y-16 py-8";
    }
    return "grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 lg:gap-x-6 lg:gap-y-10 py-8";
  };

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col bg-[#faf9f6] pt-0">
      <DirectoryFilterRibbon
        filters={filters}
        onChange={setFilters}
        resultCount={filteredProperties.length}
        density={density}
        onChangeDensity={setDensity}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 py-6 px-6 lg:px-10 border-b border-black/5 bg-[#faf9f6] shrink-0">
        <div>
          <h2 className="font-serif text-xl lg:text-2xl text-[#0f1115] font-light leading-tight">
            {locationTitle}
          </h2>
          <p className="tracking-[0.15em] text-[10px] uppercase text-slate-400 font-medium mt-1">
            {filteredProperties.length} {filteredProperties.length === 1 ? "listing" : "listings"} available
          </p>
        </div>
        <button
          type="button"
          onClick={() => setViewMode(viewMode === "feed" ? "map" : "feed")}
          className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#0f1115] border border-[#0f1115]/10 rounded-full px-4 py-2 bg-white/50 backdrop-blur-sm hover:bg-[#0f1115] hover:text-[#faf9f6] transition-all duration-300 shadow-sm cursor-pointer"
        >
          {viewMode === "feed" ? "🗺️ Map View" : "📋 Feed View"}
        </button>
      </div>

      <div className="flex flex-1 flex-col lg:h-[calc(100dvh-5rem-3rem-84px)] lg:min-h-0 lg:flex-row lg:overflow-hidden relative">
        {/* Left — scrollable feed */}
        <div
          className={`transition-all duration-500 ease-in-out lg:overflow-y-auto lg:overscroll-contain bg-[#faf9f6] ${
            viewMode === "feed"
              ? "w-full opacity-100 px-6 lg:px-10"
              : "w-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          <div className={getGridClass(density)}>
            {filteredProperties.length === 0 ? (
              <p className="py-16 text-sm text-slate-600">
                No properties match your filters. Try adjusting your criteria.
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
                />
              ))
            )}
          </div>
        </div>

        {/* Right — sticky map canvas */}
        <div
          className={`transition-all duration-500 ease-in-out bg-[#0f1115] ${
            viewMode === "map"
              ? "w-full h-[calc(100vh-180px)] lg:h-auto opacity-100"
              : "w-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          <DirectoryMapCanvas
            properties={filteredProperties}
            activePropertyId={activePropertyId}
            onSelectProperty={handleSelectProperty}
          />
        </div>
      </div>
    </div>
  );
}
