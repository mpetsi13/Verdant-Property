import type { Property } from "@/types/property";

export type PriceRangeFilter =
  | "any"
  | "under_3m"
  | "3m_5m"
  | "5m_10m"
  | "over_10m"
  | "under_5k"
  | "5k_10k"
  | "over_10k";

export type BedroomFilter = "any" | "4" | "5" | "6" | "7";

export type PropertyTypeFilter =
  | "all"
  | "house"
  | "townhouse"
  | "penthouse"
  | "manor";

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

export interface MapPosition {
  top: string;
  left: string;
}

const MAP_POSITIONS: Record<string, MapPosition> = {
  "vp-001": { top: "38%", left: "44%" },
  "vp-002": { top: "52%", left: "42%" },
  "vp-003": { top: "46%", left: "50%" },
  "vp-004": { top: "62%", left: "28%" },
  "vp-005": { top: "58%", left: "36%" },
  "vp-006": { top: "32%", left: "48%" },
};

function inferPropertyType(property: Property): PropertyTypeFilter {
  const title = property.title.toLowerCase();
  if (title.includes("penthouse")) return "penthouse";
  if (title.includes("townhouse")) return "townhouse";
  if (title.includes("manor")) return "manor";
  return "house";
}

function matchesPriceRange(price: number, range: PriceRangeFilter, isRent: boolean): boolean {
  if (range === "any") return true;
  if (isRent) {
    switch (range) {
      case "under_5k":
        return price < 5000;
      case "5k_10k":
        return price >= 5000 && price <= 10000;
      case "over_10k":
        return price > 10000;
      default:
        return true;
    }
  } else {
    switch (range) {
      case "under_3m":
        return price < 3000000;
      case "3m_5m":
        return price >= 3000000 && price <= 5000000;
      case "5m_10m":
        return price > 5000000 && price <= 10000000;
      case "over_10m":
        return price > 10000000;
      default:
        return true;
    }
  }
}

function sortProperties(list: Property[], sort: SortOption, isRent: boolean): Property[] {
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
  isRent: boolean = false
): Property[] {
  const filtered = properties.filter((property) => {
    const targetPrice = isRent ? property.rentMonthly : property.price;
    if (!matchesPriceRange(targetPrice, filters.priceRange, isRent)) {
      return false;
    }

    if (filters.bedrooms !== "any") {
      const minBeds = Number(filters.bedrooms);
      if (property.beds < minBeds) {
        return false;
      }
    }

    if (filters.propertyType !== "all") {
      if (inferPropertyType(property) !== filters.propertyType) {
        return false;
      }
    }

    return true;
  });

  return sortProperties(filtered, filters.sort, isRent);
}

export function getMapPosition(propertyId: string): MapPosition {
  return (
    MAP_POSITIONS[propertyId] ?? {
      top: `${20 + (propertyId.charCodeAt(3) % 60)}%`,
      left: `${25 + (propertyId.charCodeAt(4) % 50)}%`,
    }
  );
}
