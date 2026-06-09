"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type SearchTab = "buy" | "rent" | "valuation";

const TABS: { id: SearchTab; label: string }[] = [
  { id: "buy", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "valuation", label: "Instant Valuation" },
];

const MIN_BEDS_OPTIONS = [
  { value: "", label: "Min beds" },
  { value: "1", label: "1+" },
  { value: "2", label: "2+" },
  { value: "3", label: "3+" },
  { value: "4", label: "4+" },
  { value: "5", label: "5+" },
  { value: "6", label: "6+" },
];

const MAX_PRICE_OPTIONS = [
  { value: "", label: "Max price" },
  { value: "2500000", label: "£2,500,000" },
  { value: "5000000", label: "£5,000,000" },
  { value: "7500000", label: "£7,500,000" },
  { value: "10000000", label: "£10,000,000" },
  { value: "15000000", label: "£15,000,000" },
  { value: "20000000", label: "£20,000,000+" },
];

const fieldClass =
  "w-full bg-transparent px-4 py-4 text-sm text-white placeholder:text-white/80 focus:outline-none";

interface SearchHubProps {
  compact?: boolean;
}

export default function SearchHub({ compact = false }: SearchHubProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchTab>("buy");
  const [location, setLocation] = useState("");
  const [minBeds, setMinBeds] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams();
    params.set("mode", activeTab);
    if (location.trim()) params.set("location", location.trim());
    if (minBeds) params.set("minBeds", minBeds);
    if (maxPrice) params.set("maxPrice", maxPrice);

    const query = params.toString();
    router.push(query ? `/?${query}#properties` : "/#properties");
  }

  return (
    <div
      className={`w-full border border-white/10 bg-slate-950/40 p-6 backdrop-blur-xl md:p-8 ${
        compact ? "max-w-md" : "max-w-4xl"
      }`}
    >
      <div className="grid w-full grid-cols-3 border-b border-white/10">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`border-r border-white/10 px-1 py-4 text-center text-[10px] uppercase tracking-widest transition-colors last:border-r-0 sm:text-xs ${
              activeTab === tab.id
                ? "bg-white/10 font-medium text-white"
                : "text-white/50 hover:bg-white/5 hover:text-white/80"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-0">
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter location, town or postcode..."
            className={`${fieldClass} md:flex-1 md:border-r md:border-white/20`}
            aria-label="Location"
          />
          <select
            value={minBeds}
            onChange={(e) => setMinBeds(e.target.value)}
            className={`search-select ${fieldClass} md:w-36 md:shrink-0 md:border-r md:border-white/20 md:pr-10`}
            aria-label="Minimum bedrooms"
          >
            {MIN_BEDS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className={`search-select ${fieldClass} md:w-44 md:shrink-0 md:border-r md:border-white/20 md:pr-10`}
            aria-label="Maximum price"
          >
            {MAX_PRICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="w-full bg-white/90 px-8 py-4 text-xs font-medium uppercase tracking-widest text-slate-900 transition-colors hover:bg-white md:w-auto md:shrink-0"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
