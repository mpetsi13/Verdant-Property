"use client";

import type { DirectoryFilters } from "@/lib/directory";

interface DirectoryFilterRibbonProps {
  filters: DirectoryFilters;
  onChange: (filters: DirectoryFilters) => void;
  resultCount: number;
  density: number;
  onChangeDensity: (density: number) => void;
}

const selectClass =
  "cursor-pointer border-0 bg-transparent text-[10px] uppercase tracking-widest text-slate-600 outline-none transition-colors hover:text-slate-900";

export default function DirectoryFilterRibbon({
  filters,
  onChange,
  resultCount,
  density,
  onChangeDensity,
}: DirectoryFilterRibbonProps) {
  function update<K extends keyof DirectoryFilters>(
    key: K,
    value: DirectoryFilters[K]
  ) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="shrink-0 border-b border-black/5 bg-[#faf9f6] px-6 py-3 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-10">
          <label className="flex items-center gap-2">
            <span className="tracking-widest text-[10px] uppercase text-slate-400">
              Price Range
            </span>
            <select
              value={filters.priceRange}
              onChange={(e) =>
                update(
                  "priceRange",
                  e.target.value as DirectoryFilters["priceRange"]
                )
              }
              className={selectClass}
              aria-label="Price range"
            >
              <option value="any">Any Price</option>
              <option value="under_3m">Up to £3M</option>
              <option value="3m_5m">£3M – £5M</option>
              <option value="5m_10m">£5M – £10M</option>
              <option value="over_10m">£10M+</option>
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="tracking-widest text-[10px] uppercase text-slate-400">
              Bedrooms
            </span>
            <select
              value={filters.bedrooms}
              onChange={(e) =>
                update(
                  "bedrooms",
                  e.target.value as DirectoryFilters["bedrooms"]
                )
              }
              className={selectClass}
              aria-label="Bedrooms"
            >
              <option value="any">Any</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
              <option value="6">6+</option>
              <option value="7">7+</option>
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="tracking-widest text-[10px] uppercase text-slate-400">
              Property Type
            </span>
            <select
              value={filters.propertyType}
              onChange={(e) =>
                update(
                  "propertyType",
                  e.target.value as DirectoryFilters["propertyType"]
                )
              }
              className={selectClass}
              aria-label="Property type"
            >
              <option value="all">All Types</option>
              <option value="house">House</option>
              <option value="townhouse">Townhouse</option>
              <option value="penthouse">Penthouse</option>
              <option value="manor">Manor</option>
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="tracking-widest text-[10px] uppercase text-slate-400">
              Sort
            </span>
            <select
              value={filters.sort}
              onChange={(e) =>
                update("sort", e.target.value as DirectoryFilters["sort"])
              }
              className={selectClass}
              aria-label="Sort properties"
            >
              <option value="price_desc">Price: High to Low</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="beds_desc">Bedrooms: Most</option>
              <option value="beds_asc">Bedrooms: Fewest</option>
            </select>
          </label>
        </div>

        <div className="flex items-center gap-6">
          <div className="group relative flex items-center cursor-pointer">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 hover:text-[#0f1115] transition-colors font-medium">
              VIEW LAYOUT
            </span>
            <div className="flex items-center gap-1.5 overflow-hidden transition-all duration-500 ease-in-out max-w-0 opacity-0 group-hover:max-w-[120px] group-hover:opacity-100 group-hover:ml-4">
              {[1, 2, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onChangeDensity(num)}
                  className={`text-[10px] w-5 h-5 flex items-center justify-center rounded-sm transition-all duration-300 font-semibold ${
                    density === num
                      ? "bg-[#0f1115] text-white"
                      : "text-slate-400 hover:text-[#0f1115] hover:bg-black/5"
                  }`}
                  aria-label={`Show ${num} columns`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <p className="tracking-widest text-[10px] uppercase text-slate-400">
            {resultCount} {resultCount === 1 ? "Listing" : "Listings"}
          </p>
        </div>
      </div>
    </div>
  );
}
