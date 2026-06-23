"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import ValuationModal from "@/components/valuation/ValuationModal";
import { useFormat, useLanguage, useTranslations } from "@/context/LocaleContext";
import { SEARCH_HUB_COPY } from "@/lib/translations";

type SearchTab = "buy" | "rent" | "valuation";

const TABS: { id: SearchTab; labelKey: string }[] = [
  { id: "buy", labelKey: "search.buy" },
  { id: "rent", labelKey: "search.rent" },
  { id: "valuation", labelKey: "search.valuation" },
];

const MIN_BEDS_OPTIONS = [
  { value: "", labelKey: "search.minBeds" },
  { value: "0", label: "Studio" },
  { value: "2", label: "2+" },
  { value: "3", label: "3+" },
  { value: "5", label: "5+" },
];

const MAX_PRICE_BUY = ["", "250000", "500000", "1000000", "2000000"];
const MAX_PRICE_RENT = ["", "1500", "2500", "4000", "6500"];

const inputClass =
  "w-full bg-transparent px-4 py-3.5 text-sm text-white placeholder:text-white/80 focus:outline-none";

const selectClass =
  "search-select w-full bg-transparent px-4 py-3.5 text-sm text-white focus:outline-none md:pr-10";

export default function SearchHub() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("buy");
  const [location, setLocation] = useState("");
  const [minBeds, setMinBeds] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [valuationOpen, setValuationOpen] = useState(false);

  const { language } = useLanguage();
  const { t } = useTranslations();
  const { formatPrice } = useFormat();
  const copy = SEARCH_HUB_COPY[language];
  const isValuation = activeTab === "valuation";
  const isRent = activeTab === "rent";
  const maxPriceOptions = isRent ? MAX_PRICE_RENT : MAX_PRICE_BUY;

  function openValuationModal() {
    setValuationOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isValuation) {
      openValuationModal();
      return;
    }

    const params = new URLSearchParams();
    params.set("mode", activeTab);
    if (location.trim()) params.set("location", location.trim());
    if (minBeds) params.set("minBeds", minBeds);
    if (maxPrice) params.set("maxPrice", maxPrice);

    const query = params.toString();
    router.push(query ? `/properties?${query}` : "/properties");
  }

  return (
    <>
      <div className="w-full min-w-0 border border-white/10 bg-slate-950/40 p-5 backdrop-blur-xl sm:p-6 lg:w-[32rem] lg:max-w-xl">
        <div className="grid w-full grid-cols-3 border-b border-white/10">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap border-r border-white/10 px-2 py-3.5 text-center text-[10px] uppercase tracking-widest transition-colors last:border-r-0 sm:text-xs ${
                activeTab === tab.id
                  ? "bg-white/10 font-medium text-white"
                  : "text-white/50 hover:bg-white/5 hover:text-white/80"
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="border-b border-white/20">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={() => {
                if (isValuation) openValuationModal();
              }}
              placeholder={
                isValuation
                  ? t("search.valuationPlaceholder")
                  : copy.placeholder
              }
              className={`${inputClass} py-4 text-base`}
              aria-label="Postcode or location"
            />
          </div>

          {!isValuation && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-stretch">
              <div className="border-b border-white/20 sm:border-b-0 sm:border-r sm:border-white/20">
                <select
                  value={minBeds}
                  onChange={(e) => setMinBeds(e.target.value)}
                  className={selectClass}
                  aria-label="Minimum bedrooms"
                >
                  {MIN_BEDS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.labelKey ? t(option.labelKey) : option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="border-b border-white/20 sm:border-b-0 sm:border-r sm:border-white/20">
                <select
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className={selectClass}
                  aria-label="Maximum price"
                >
                  {maxPriceOptions.map((value) => (
                    <option key={value || "any"} value={value}>
                      {value ? formatPrice(Number(value)) : t("search.maxPrice")}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full shrink-0 bg-white/90 px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-slate-900 transition-colors hover:bg-white sm:w-auto sm:min-w-[7rem]"
              >
                {copy.searchButton}
              </button>
            </div>
          )}

          {isValuation && (
            <button
              type="submit"
              className="w-full bg-white/90 px-6 py-3.5 text-xs font-medium uppercase tracking-widest text-slate-900 transition-colors hover:bg-white"
            >
              {t("search.startValuation")}
            </button>
          )}
        </form>
      </div>

      <ValuationModal
        isOpen={valuationOpen}
        onClose={() => setValuationOpen(false)}
        initialAddress={location}
      />
    </>
  );
}
