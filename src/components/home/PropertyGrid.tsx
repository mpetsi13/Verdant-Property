"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import PropertyCard from "@/components/property/PropertyCard";
import { properties } from "@/lib/properties";
import { filterProperties, hasActiveFilters } from "@/lib/search";

type ColumnCount = 2 | 3 | 4;

const GRID_CLASSES: Record<ColumnCount, string> = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
};

export default function PropertyGrid() {
  const searchParams = useSearchParams();
  const [columns, setColumns] = useState<ColumnCount>(3);

  const filters = {
    location: searchParams.get("location") ?? undefined,
    minBeds: searchParams.get("minBeds") ?? undefined,
    maxPrice: searchParams.get("maxPrice") ?? undefined,
    mode: searchParams.get("mode") ?? undefined,
  };

  const filtered = filterProperties(properties, filters);
  const isFiltered = hasActiveFilters(filters);

  return (
    <section
      id="properties"
      className="bg-[#fdfdfc] px-6 pb-28 pt-32 lg:px-8 lg:pb-36 lg:pt-40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-label">Our Portfolio</p>
          <h2 className="mt-3 font-serif text-3xl text-slate-900 lg:text-4xl">
            {isFiltered ? "Search Results" : "Featured Properties"}
          </h2>
          <p className="mt-3 max-w-md text-slate-600">
            {isFiltered
              ? `${filtered.length} ${filtered.length === 1 ? "property" : "properties"} matching your criteria`
              : "Six exceptional listings from London and the Home Counties"}
          </p>
        </div>

        <div className="mb-10 flex items-center justify-end gap-3">
          <span className="text-xs uppercase tracking-widest text-slate-500">
            View Layout:
          </span>
          {([2, 3, 4] as ColumnCount[]).map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => setColumns(count)}
              className={`min-w-[2rem] text-sm transition-colors ${
                columns === count
                  ? "font-semibold text-slate-900"
                  : "text-slate-400 hover:text-slate-600"
              }`}
              aria-label={`${count} column layout`}
              aria-pressed={columns === count}
            >
              {count}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-slate-600">
            No properties match your search. Try adjusting your location or filters.
          </p>
        ) : (
          <div className={`grid gap-10 lg:gap-12 ${GRID_CLASSES[columns]}`}>
            {filtered.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                columns={columns}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
