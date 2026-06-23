"use client";

import type { DirectoryFilters } from "@/lib/directory";
import { useTranslations } from "@/context/LocaleContext";

interface DirectoryFilterRibbonProps {
  filters: DirectoryFilters;
  onChange: (filters: DirectoryFilters) => void;
  isRent: boolean;
}

const selectClass =
  "cursor-pointer border-0 bg-transparent text-[10px] font-medium uppercase tracking-widest text-[#0f1115]/60 outline-none transition-colors hover:text-[#0f1115]";

export default function DirectoryFilterRibbon({
  filters,
  onChange,
  isRent,
}: DirectoryFilterRibbonProps) {
  const { t } = useTranslations();

  function update<K extends keyof DirectoryFilters>(
    key: K,
    value: DirectoryFilters[K],
  ) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="shrink-0 border-b border-[#0f1115]/10 bg-transparent py-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-10">
          <label className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#0f1115]/40">
              {t("directory.priceRange")}
            </span>
            <select
              value={filters.priceRange}
              onChange={(e) =>
                update(
                  "priceRange",
                  e.target.value as DirectoryFilters["priceRange"],
                )
              }
              className={selectClass}
              aria-label={t("directory.priceRange")}
            >
              {isRent ? (
                <>
                  <option value="any">{t("priceFilters.any")}</option>
                  <option value="under_1500">{t("priceFilters.rentUnder1500")}</option>
                  <option value="1500_2500">{t("priceFilters.rent1500to2500")}</option>
                  <option value="2500_4000">{t("priceFilters.rent2500to4000")}</option>
                  <option value="over_4000">{t("priceFilters.rentOver4000")}</option>
                </>
              ) : (
                <>
                  <option value="any">{t("priceFilters.any")}</option>
                  <option value="under_250k">{t("priceFilters.buyUnder250")}</option>
                  <option value="250k_500k">{t("priceFilters.buy250to500")}</option>
                  <option value="500k_1m">{t("priceFilters.buy500to1m")}</option>
                  <option value="over_1m">{t("priceFilters.buyOver1m")}</option>
                </>
              )}
            </select>
          </label>

          <label className="flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#0f1115]/40">
              {t("directory.bedrooms")}
            </span>
            <select
              value={filters.bedrooms}
              onChange={(e) =>
                update(
                  "bedrooms",
                  e.target.value as DirectoryFilters["bedrooms"],
                )
              }
              className={selectClass}
              aria-label={t("directory.bedrooms")}
            >
              <option value="any">{t("directory.any")}</option>
              <option value="studio">{t("directory.studio")}</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="5">5+</option>
            </select>
          </label>
        </div>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() =>
              update(
                "sort",
                filters.sort === "price_desc" ? "price_asc" : "price_desc",
              )
            }
            className="cursor-pointer text-[10px] font-semibold uppercase tracking-widest text-[#0f1115]/60 transition-colors hover:text-[#0f1115]"
          >
            {t("directory.sortPrice")} (
            {filters.sort === "price_desc"
              ? t("directory.highToLow")
              : t("directory.lowToHigh")}
            )
          </button>
        </div>
      </div>
    </div>
  );
}
