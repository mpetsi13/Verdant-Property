"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { SEARCH_HERO_COPY } from "@/lib/translations";

interface SearchHeroProps {
  mode: "buy" | "rent";
}

const MIN_BEDS_OPTIONS = [
  { value: "", label: "Min Beds" },
  { value: "1", label: "1 Bed" },
  { value: "2", label: "2 Beds" },
  { value: "3", label: "3 Beds" },
  { value: "4", label: "4 Beds" },
  { value: "5", label: "5+ Beds" },
];

const MAX_PRICE_RENT_OPTIONS = [
  { value: "", label: "Max Price" },
  { value: "1000", label: "£1,000 pcm" },
  { value: "1500", label: "£1,500 pcm" },
  { value: "2000", label: "£2,000 pcm" },
  { value: "3000", label: "£3,000 pcm" },
  { value: "5000", label: "£5,000 pcm" },
  { value: "10000", label: "£10,000+ pcm" },
];

const PROPERTY_TYPES = ["Houses", "Flats", "Any"];

export default function SearchHero({ mode }: SearchHeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [minBeds, setMinBeds] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Any"]);

  const { language } = useLanguage();
  const copy = SEARCH_HERO_COPY[language];

  const isRent = mode === "rent";
  const headline = copy.headline[mode];
  const modeTag = isRent ? "TO RENT" : "FOR SALE";

  function toggleType(type: string) {
    if (type === "Any") {
      setSelectedTypes(["Any"]);
      return;
    }
    setSelectedTypes((prev) => {
      const without = prev.filter((t) => t !== "Any");
      if (without.includes(type)) {
        const next = without.filter((t) => t !== type);
        return next.length === 0 ? ["Any"] : next;
      }
      return [...without, type];
    });
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("mode", mode);
    if (query.trim()) params.set("q", query.trim());
    if (isRent) {
      if (minBeds) params.set("minBeds", minBeds);
      if (maxPrice) params.set("maxPrice", maxPrice);
      const types = selectedTypes.filter((t) => t !== "Any");
      if (types.length) params.set("types", types.join(","));
    }
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/search-hero.png')" }}
        aria-hidden="true"
      />

      {/* Dark gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(10,12,16,0.72) 0%, rgba(10,12,16,0.55) 50%, rgba(10,12,16,0.75) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.35) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Floating search card */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-5">
        <div
          className="rounded-md px-8 py-10 md:px-10 md:py-12"
          style={{
            background: "rgba(244, 242, 238, 0.96)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.6)",
            boxShadow:
              "0 32px 80px rgba(0,0,0,0.28), 0 8px 24px rgba(0,0,0,0.16)",
          }}
        >
          {/* Mode tag */}
          <p className="text-[9px] font-semibold tracking-[0.3em] uppercase text-[#9C8466] mb-3">
            {modeTag}
          </p>

          {/* Headline */}
          <h1 className="font-serif text-[1.75rem] md:text-[2.1rem] font-medium text-[#0f1115] leading-tight mb-7">
            {headline}
          </h1>

          <form onSubmit={handleSearch} noValidate>
            {/* Search bar row */}
            <div className="flex gap-2 mb-4">
              <input
                id={`${mode}-search-input`}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.placeholder}
                className="flex-1 bg-white border border-[#0f1115]/15 rounded-sm px-4 py-3 text-sm text-[#0f1115] placeholder-[#0f1115]/35 outline-none focus:border-[#9C8466] focus:ring-2 focus:ring-[#9C8466]/15 transition-all font-light"
                aria-label="Search location"
              />
              <button
                id={`${mode}-search-btn`}
                type="submit"
                className="bg-[#0f1115] text-white px-6 py-3 rounded-sm text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-[#9C8466] transition-colors whitespace-nowrap"
              >
                {copy.searchButton}
              </button>
            </div>

            {/* Rent-only filters */}
            {isRent && (
              <>
                {/* Dropdowns */}
                <div className="flex gap-2 mb-4">
                  <div className="relative flex-1 cursor-pointer bg-white/80 border border-[#0f1115]/15 rounded-sm px-3.5 py-2.5 hover:border-[#9C8466] transition-colors flex items-center justify-between min-h-[38px]">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-[#0f1115] select-none">
                      {MIN_BEDS_OPTIONS.find((o) => o.value === minBeds)?.label || "Min Beds"}
                    </span>
                    <span className="text-[#0f1115]/40" aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <select
                      id="rent-min-beds"
                      value={minBeds}
                      onChange={(e) => setMinBeds(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label="Minimum bedrooms"
                    >
                      {MIN_BEDS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="relative flex-1 cursor-pointer bg-white/80 border border-[#0f1115]/15 rounded-sm px-3.5 py-2.5 hover:border-[#9C8466] transition-colors flex items-center justify-between min-h-[38px]">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-[#0f1115] select-none">
                      {MAX_PRICE_RENT_OPTIONS.find((o) => o.value === maxPrice)?.label || "Max Price"}
                    </span>
                    <span className="text-[#0f1115]/40" aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <select
                      id="rent-max-price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label="Maximum price"
                    >
                      {MAX_PRICE_RENT_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Property type checkboxes */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] uppercase tracking-[0.15em] font-medium text-[#0f1115]/50 mr-1">
                    Type
                  </span>
                  {PROPERTY_TYPES.map((type) => {
                    const checked = selectedTypes.includes(type);
                    return (
                      <label
                        key={type}
                        id={`rent-type-${type.toLowerCase()}`}
                        className={`flex items-center gap-1.5 cursor-pointer border rounded-sm px-3 py-1.5 transition-all select-none ${
                          checked
                            ? "bg-[#0f1115] border-[#0f1115] text-white"
                            : "bg-white border-[#0f1115]/15 text-[#0f1115]/60 hover:border-[#9C8466] hover:text-[#9C8466]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={() => toggleType(type)}
                          aria-label={type}
                        />
                        <span className="text-[9px] uppercase tracking-[0.15em] font-semibold">
                          {type}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </>
            )}
          </form>
        </div>

        {/* Subtle caption beneath card */}
        <p className="mt-5 text-center text-[10px] uppercase tracking-[0.2em] text-white/40 font-light">
          Verdant Property &mdash; Curated homes across the United Kingdom
        </p>
      </div>
    </div>
  );
}
