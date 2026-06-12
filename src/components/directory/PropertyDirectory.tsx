"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import DirectoryFeedCard from "@/components/directory/DirectoryFeedCard";
import DirectoryFilterRibbon from "@/components/directory/DirectoryFilterRibbon";
import DirectoryMapCanvas from "@/components/directory/DirectoryMapCanvas";
import DirectorySidebar from "@/components/directory/DirectorySidebar";
import ValuationModal from "@/components/valuation/ValuationModal";
import {
  DEFAULT_DIRECTORY_FILTERS,
  filterDirectoryProperties,
  type DirectoryFilters,
} from "@/lib/directory";
import { properties } from "@/lib/properties";

export default function PropertyDirectory() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const isRent = mode === "rent";

  const [filters, setFilters] = useState<DirectoryFilters>(
    DEFAULT_DIRECTORY_FILTERS
  );
  const [activePropertyId, setActivePropertyId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"feed" | "map">("feed");
  const density = 1;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [prevFilters, setPrevFilters] = useState<DirectoryFilters>(filters);
  const [prevIsRent, setPrevIsRent] = useState<boolean>(isRent);
  const [valuationOpen, setValuationOpen] = useState(false);

  // Reset page when filters are changed
  if (filters !== prevFilters) {
    setCurrentPage(1);
    setPrevFilters(filters);
  }

  // Reset filters priceRange when rent mode changes
  if (isRent !== prevIsRent) {
    setFilters((prev) => ({
      ...prev,
      priceRange: "any",
    }));
    setPrevIsRent(isRent);
    setCurrentPage(1);
  }

  const filteredProperties = useMemo(
    () => filterDirectoryProperties(properties, filters, isRent),
    [filters, isRent]
  );

  const duplicatedProperties = useMemo(() => {
    // Multiply by 8 to get exactly 48 items if all 6 match, ensuring unique React keys
    return Array.from({ length: 8 }).flatMap((_, i) =>
      filteredProperties.map((p) => ({
        ...p,
        id: `${p.id}-page-${i}`,
      }))
    );
  }, [filteredProperties]);

  const itemsPerPage = 12;
  const totalPages = Math.max(1, Math.ceil(duplicatedProperties.length / itemsPerPage));

  const paginatedProperties = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return duplicatedProperties.slice(startIdx, startIdx + itemsPerPage);
  }, [duplicatedProperties, currentPage]);

  function handleSelectProperty(id: string) {
    setActivePropertyId(id);
    setViewMode("feed");
    
    // Find index in duplicated properties list and adjust active page
    const idx = duplicatedProperties.findIndex((p) => p.id.startsWith(id));
    if (idx !== -1) {
      const page = Math.floor(idx / itemsPerPage) + 1;
      setCurrentPage(page);
    }

    // Let the view state update and render the feed before scrolling
    setTimeout(() => {
      document
        .getElementById(`property-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 200);
  }

  let locationTitle = isRent
    ? "Exceptional Rentals in London & Home Counties"
    : "Properties in London & Home Counties";
  if (filters.propertyType !== "all") {
    const typeLabel =
      filters.propertyType.charAt(0).toUpperCase() +
      filters.propertyType.slice(1) +
      "s";
    locationTitle = isRent
      ? `${typeLabel} to Rent in London`
      : `${typeLabel} in London & Home Counties`;
  }

  const getGridClass = (d: number) => {
    if (d === 1) {
      return "grid grid-cols-1 max-w-5xl mx-auto gap-y-12 lg:gap-y-16 py-6 lg:py-10";
    }
    return "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-12 lg:gap-y-16 py-8";
  };

  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col bg-[#F4F2EE] pt-0">

      <div className="flex flex-wrap items-center justify-between gap-4 py-6 px-6 lg:px-10 border-b border-[#0f1115]/10 bg-[#F4F2EE] shrink-0">
        <div>
          <h2 className="font-serif text-xl lg:text-2xl text-[#0f1115] font-light leading-tight">
            {locationTitle}
          </h2>
          <p className="tracking-[0.15em] text-[10px] uppercase text-[#0f1115]/40 font-medium mt-1">
            {filteredProperties.length} {filteredProperties.length === 1 ? "listing" : "listings"} available
          </p>
        </div>
        <button
          type="button"
          onClick={() => setViewMode(viewMode === "feed" ? "map" : "feed")}
          className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#0f1115] border border-[#0f1115]/10 rounded-full px-4 py-2 bg-[#EAE7E2] hover:bg-[#0f1115] hover:text-[#F4F2EE] transition-all duration-300 shadow-sm cursor-pointer"
        >
          {viewMode === "feed" ? "🗺️ Map View" : "📋 Feed View"}
        </button>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row relative">
        {/* Left — scrollable feed */}
        <div
          className={`transition-all duration-500 ease-in-out bg-[#F4F2EE] ${
            viewMode === "feed"
              ? "w-full opacity-100 px-6 lg:px-10"
              : "w-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          <div className="max-w-[1600px] mx-auto py-6">
            <div className="lg:grid lg:grid-cols-3 lg:gap-8 items-start">
              
              {/* Left columns (Catalog Feed) */}
              <div className="lg:col-span-2 flex flex-col">
                <DirectoryFilterRibbon
                  filters={filters}
                  onChange={setFilters}
                  isRent={isRent}
                />

                <div className={getGridClass(density)}>
                  {paginatedProperties.length === 0 ? (
                    <p className="py-16 text-sm text-[#0f1115]/50">
                      No properties match your filters. Try adjusting your criteria.
                    </p>
                  ) : (
                    paginatedProperties.map((property) => (
                      <DirectoryFeedCard
                        key={property.id}
                        property={property}
                        isActive={activePropertyId === property.id.split("-page-")[0]}
                        onHover={() => setActivePropertyId(property.id.split("-page-")[0])}
                        onLeave={() => setActivePropertyId(null)}
                        density={density}
                        isRent={isRent}
                      />
                    ))
                  )}
                </div>

                {/* Chapter-style Pagination controls */}
                {totalPages > 1 && (
                  <div className="flex flex-col items-center justify-center border-t border-[#0f1115]/10 pt-10 pb-16 mt-6">
                    <div className="flex items-center gap-8">
                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className={`w-28 text-center text-[10px] tracking-widest uppercase font-semibold border-2 border-[#0f1115] py-2.5 transition-all duration-300 ${
                          currentPage === 1
                            ? "opacity-30 cursor-not-allowed text-[#0f1115]"
                            : "text-[#0f1115] hover:bg-[#0f1115] hover:text-[#F4F2EE] cursor-pointer"
                        }`}
                      >
                        PREVIOUS
                      </button>
                      
                      <span className="text-[10px] tracking-widest uppercase font-semibold text-[#0f1115]">
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        type="button"
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className={`w-28 text-center text-[10px] tracking-widest uppercase font-semibold border-2 border-[#0f1115] py-2.5 transition-all duration-300 ${
                          currentPage === totalPages
                            ? "opacity-30 cursor-not-allowed text-[#0f1115]"
                            : "text-[#0f1115] hover:bg-[#0f1115] hover:text-[#F4F2EE] cursor-pointer"
                        }`}
                      >
                        NEXT
                      </button>
                    </div>
                  </div>
                )}

                {/* Foundational Trust Footer */}
                <div className="mt-8 bg-[#EAE7E2] border border-[#0f1115]/10 p-8 lg:p-12 rounded-sm shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-[#0f1115] tracking-wide uppercase">
                        HOW WE HELP
                      </h4>
                      <p className="mt-3 text-xs leading-relaxed text-[#0f1115]/75 font-light">
                        We do all the hard work for you. We find great houses, set up your viewings, and help you look after the paperwork from start to finish.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-[#0f1115] tracking-wide uppercase">
                        {isRent ? "RENTING YOUR HOME" : "BUYING YOUR HOME"}
                      </h4>
                      <p className="mt-3 text-xs leading-relaxed text-[#0f1115]/75 font-light">
                        {isRent
                          ? "We work with top landlords and references to make securing your next tenancy completely smooth and simple."
                          : "We work with great banks and lenders to help you secure the right loan for your home, keeping the process clear and stress-free."}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-[#0f1115] tracking-wide uppercase">
                        SECRET HOMES
                      </h4>
                      <p className="mt-3 text-xs leading-relaxed text-[#0f1115]/75 font-light">
                        Some of our best homes are completely hidden and never listed online. Message our desk to see our private collection.
                      </p>
                    </div>
                  </div>

                  <div className="mt-10 mb-8 flex justify-center border-t border-b border-[#0f1115]/10 py-6">
                    <button
                      type="button"
                      onClick={() => setValuationOpen(true)}
                      className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0f1115] hover:text-[#9C8466] transition-colors cursor-pointer"
                    >
                      LIST A PROPERTY
                    </button>
                  </div>

                  <div className="text-center text-[9px] uppercase tracking-[0.15em] text-[#0f1115]/40 leading-relaxed">
                    <p>
                      &copy; {new Date().getFullYear()} Verdant Property Limited. All rights reserved.
                    </p>
                    <p className="mt-1.5 text-[#0f1115]/30">
                      Verdant Property Limited is registered in England & Wales (No. 12948194). Registered office: 15 Grosvenor Place, London SW1X 7HH. Authorized and regulated by the Financial Conduct Authority for estate agency and advisory services.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right column (Sticky Sidebar) */}
              <div className="lg:col-span-1 lg:sticky lg:top-24 h-fit pb-12 mt-6 lg:mt-0">
                <DirectorySidebar isRent={isRent} />
              </div>

            </div>
          </div>
        </div>

        {/* Right — sticky map canvas */}
        <div
          className={`transition-all duration-500 ease-in-out bg-[#0f1115] shrink-0 ${
            viewMode === "map"
              ? "w-full h-[calc(100vh-170px)] lg:h-[calc(100vh-170px)] opacity-100"
              : "w-0 h-0 opacity-0 pointer-events-none overflow-hidden"
          }`}
        >
          <DirectoryMapCanvas
            properties={filteredProperties}
            activePropertyId={activePropertyId}
            onSelectProperty={handleSelectProperty}
          />
        </div>
      </div>

      <ValuationModal
        isOpen={valuationOpen}
        onClose={() => setValuationOpen(false)}
      />
    </div>
  );
}
