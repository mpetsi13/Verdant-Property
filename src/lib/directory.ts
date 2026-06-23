import type { Property } from "@/types/property";

export type PriceRangeFilter =
  | "any"
  | "under_250k"
  | "250k_500k"
  | "500k_1m"
  | "over_1m"
  | "under_1500"
  | "1500_2500"
  | "2500_4000"
  | "over_4000";

export type BedroomFilter = "any" | "studio" | "2" | "3" | "5";

export type PropertyTypeFilter =
  | "all"
  | "flat"
  | "terraced"
  | "semi-detached"
  | "detached"
  | "maisonette"
  | "townhouse";

export type SortOption =
  | "price_desc"
  | "price_asc"
  | "beds_desc"
  | "beds_asc";

export interface DirectoryFilters {
  priceRange: PriceRangeFilter;
  bedrooms: BedroomFilter;
  propertyType: PropertyTypeFilter;
  sort: SortOption;
}

export const DEFAULT_DIRECTORY_FILTERS: DirectoryFilters = {
  priceRange: "any",
  bedrooms: "any",
  propertyType: "all",
  sort: "price_desc",
};

function matchesPriceRange(
  price: number,
  range: PriceRangeFilter,
  isRent: boolean,
): boolean {
  if (range === "any") return true;
  if (isRent) {
    switch (range) {
      case "under_1500":
        return price < 1500;
      case "1500_2500":
        return price >= 1500 && price <= 2500;
      case "2500_4000":
        return price > 2500 && price <= 4000;
      case "over_4000":
        return price > 4000;
      default:
        return true;
    }
  }
  switch (range) {
    case "under_250k":
      return price < 250000;
    case "250k_500k":
      return price >= 250000 && price <= 500000;
    case "500k_1m":
      return price > 500000 && price <= 1000000;
    case "over_1m":
      return price > 1000000;
    default:
      return true;
  }
}

function matchesBedrooms(property: Property, filter: BedroomFilter): boolean {
  if (filter === "any") return true;
  if (filter === "studio") return property.beds === 0;
  return property.beds >= Number(filter);
}

function sortProperties(
  list: Property[],
  sort: SortOption,
  isRent: boolean,
): Property[] {
  const sorted = [...list];
  switch (sort) {
    case "price_desc":
      return sorted.sort((a, b) => {
        const priceA = isRent ? a.rentMonthly : a.price;
        const priceB = isRent ? b.rentMonthly : b.price;
        return priceB - priceA;
      });
    case "price_asc":
      return sorted.sort((a, b) => {
        const priceA = isRent ? a.rentMonthly : a.price;
        const priceB = isRent ? b.rentMonthly : b.price;
        return priceA - priceB;
      });
    case "beds_desc":
      return sorted.sort((a, b) => b.beds - a.beds);
    case "beds_asc":
      return sorted.sort((a, b) => a.beds - b.beds);
  }
}

export function filterDirectoryProperties(
  properties: Property[],
  filters: DirectoryFilters,
  isRent: boolean = false,
): Property[] {
  const filtered = properties.filter((property) => {
    if (property.listingMode !== (isRent ? "rent" : "buy")) {
      return false;
    }

    const targetPrice = isRent ? property.rentMonthly : property.price;
    if (!matchesPriceRange(targetPrice, filters.priceRange, isRent)) {
      return false;
    }

    if (!matchesBedrooms(property, filters.bedrooms)) {
      return false;
    }

    if (
      filters.propertyType !== "all" &&
      property.propertyType !== filters.propertyType
    ) {
      return false;
    }

    return true;
  });

  return sortProperties(filtered, filters.sort, isRent);
}
