"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useFormat,
  useTranslations,
} from "@/context/LocaleContext";
import { MAX_PRICE_RENT_OPTIONS } from "@/lib/translations";

interface SearchHeroProps {
  mode: "buy" | "rent";
}

const MIN_BEDS_OPTIONS = [
  { value: "", labelKey: "search.minBeds" },
  { value: "0", labelKey: "directory.studio" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "5", label: "5+" },
];

const PROPERTY_TYPES = ["Houses", "Flats", "Any"];

export default function SearchHero({ mode }: SearchHeroProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [minBeds, setMinBeds] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>(["Any"]);

  const { t } = useTranslations();
  const { formatPrice } = useFormat();

  const isRent = mode === "rent";
  const headline = isRent ? t("search.headlineRent") : t("search.headlineBuy");
  const modeTag = isRent ? t("search.rent").toUpperCase() : t("search.buy").toUpperCase();

  const rentPriceOptions = MAX_PRICE_RENT_OPTIONS.map((opt) => {
    if (!opt.value) return { value: "", label: t("search.maxPrice") };
    return { value: opt.value, label: `${formatPrice(opt.gbp!)} pm` };
  });

  function getMinBedsLabel(value: string) {
    const opt = MIN_BEDS_OPTIONS.find((o) => o.value === value);
    if (!opt) return t("search.minBeds");
    if ("labelKey" in opt && opt.labelKey) return t(opt.labelKey);
    return `${opt.label} ${t("directory.bedrooms").toLowerCase()}`;
  }

  function toggleType(type: string) {
    if (type === "Any") {
      setSelectedTypes(["Any"]);
      return;
    }
    setSelectedTypes((prev) => {
      const without = prev.filter((item) => item !== "Any");
      if (without.includes(type)) {
        const next = without.filter((item) => item !== type);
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
      const types = selectedTypes.filter((item) => item !== "Any");
      if (types.length) params.set("types", types.join(","));
    }
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/search-hero.png')" }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(10,12,16,0.72) 0%, rgba(10,12,16,0.55) 50%, rgba(10,12,16,0.75) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.35) 100%)",
        }}
        aria-hidden="true"
      />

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
          <p className="text-[9px] font-semibold tracking-[0.3em] uppercase text-gold mb-3">
            {modeTag}
          </p>

          <h1 className="font-serif text-[1.75rem] md:text-[2.1rem] font-medium text-charcoal leading-tight mb-7">
            {headline}
          </h1>

          <form onSubmit={handleSearch} noValidate>
            <div className="flex gap-2 mb-4">
              <input
                id={`${mode}-search-input`}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search.placeholderHero")}
                className="flex-1 bg-white border border-charcoal/15 rounded-sm px-4 py-3 text-sm text-charcoal placeholder-charcoal/35 outline-none focus:border-gold focus:ring-2 focus:ring-gold/15 transition-all font-light"
                aria-label="Search location"
              />
              <button
                id={`${mode}-search-btn`}
                type="submit"
                className="bg-charcoal text-white px-6 py-3 rounded-sm text-[10px] font-semibold tracking-[0.2em] uppercase hover:bg-gold hover:text-charcoal transition-colors whitespace-nowrap"
              >
                {t("search.searchButton")}
              </button>
            </div>

            {isRent && (
              <>
                <div className="flex gap-2 mb-4">
                  <div className="relative flex-1 cursor-pointer bg-white/80 border border-charcoal/15 rounded-sm px-3.5 py-2.5 hover:border-gold transition-colors flex items-center justify-between min-h-[38px]">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-charcoal select-none">
                      {getMinBedsLabel(minBeds)}
                    </span>
                    <span className="text-charcoal/40" aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <select
                      id="rent-min-beds"
                      value={minBeds}
                      onChange={(e) => setMinBeds(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label={t("search.minBeds")}
                    >
                      {MIN_BEDS_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                          {getMinBedsLabel(o.value)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="relative flex-1 cursor-pointer bg-white/80 border border-charcoal/15 rounded-sm px-3.5 py-2.5 hover:border-gold transition-colors flex items-center justify-between min-h-[38px]">
                    <span className="text-[10px] uppercase tracking-[0.15em] font-medium text-charcoal select-none">
                      {rentPriceOptions.find((o) => o.value === maxPrice)?.label ||
                        t("search.maxPrice")}
                    </span>
                    <span className="text-charcoal/40" aria-hidden="true">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    <select
                      id="rent-max-price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      aria-label={t("search.maxPrice")}
                    >
                      {rentPriceOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] uppercase tracking-[0.15em] font-medium text-charcoal/50 mr-1">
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
                            ? "bg-charcoal border-charcoal text-white"
                            : "bg-white border-charcoal/15 text-charcoal/60 hover:border-gold hover:text-gold"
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

        <p className="mt-5 text-center text-[10px] uppercase tracking-[0.2em] text-white/40 font-light">
          {t("hero.tagline")}
        </p>
      </div>
    </div>
  );
}
