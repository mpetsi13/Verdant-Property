"use client";

import type { DirectoryFilters } from "@/lib/directory";

interface DirectoryFilterRibbonProps {
  filters: DirectoryFilters;
  onChange: (filters: DirectoryFilters) => void;
  isRent: boolean;
}

const selectClass =
  "cursor-pointer border-0 bg-transparent text-[10px] uppercase tracking-widest text-[#0f1115]/60 outline-none transition-colors hover:text-[#0f1115] font-medium";

export default function DirectoryFilterRibbon({
  filters,
  onChange,
  isRent,
}: DirectoryFilterRibbonProps) {
  function update<K extends keyof DirectoryFilters>(
    key: K,
    value: DirectoryFilters[K]
  ) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="shrink-0 border-b border-[#0f1115]/10 bg-transparent py-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-10">
          <label className="flex items-center gap-2">
            <span className="tracking-widest text-[10px] uppercase text-[#0f1115]/40 font-semibold">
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
              {isRent ? (
                <>
                  <option value="any">Any Price</option>
                  <option value="under_5k">Up to £5,000 pm</option>
                  <option value="5k_10k">£5,000 – £10,000 pm</option>
                  <option value="over_10k">£10,000+ pm</option>
                </>
              ) : (
                <>
                  <option value="any">Any Price</option>
                  <option value="under_3m">Up to £3M</option>
                  <option value="3m_5m">£3M – £5M</option>
                  <option value="5m_10m">£5M – £10M</option>
                  <option value="over_10m">£10M+</option>
                </>
              )}
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="tracking-widest text-[10px] uppercase text-[#0f1115]/40 font-semibold">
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
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() =>
              update("sort", filters.sort === "price_desc" ? "price_asc" : "price_desc")
            }
            className="text-[10px] uppercase tracking-widest text-[#0f1115]/60 hover:text-[#0f1115] transition-colors font-semibold cursor-pointer"
          >
            SORT: PRICE ({filters.sort === "price_desc" ? "HIGH TO LOW" : "LOW TO HIGH"})
          </button>
        </div>
      </div>
    </div>
  );
}
