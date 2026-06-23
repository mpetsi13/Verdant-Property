import type { Property } from "@/types/property";

export interface SearchFilters {
  location?: string;
  minBeds?: string;
  maxPrice?: string;
  mode?: string;
}

export function filterProperties(
  properties: Property[],
  filters: SearchFilters,
): Property[] {
  const isRent = filters.mode === "rent";

  return properties.filter((property) => {
    if (property.listingMode !== (isRent ? "rent" : "buy")) {
      return false;
    }

    if (filters.location) {
      const query = filters.location.toLowerCase();
      if (!property.location.toLowerCase().includes(query)) {
        return false;
      }
    }

    if (filters.minBeds) {
      const minBeds = Number(filters.minBeds);
      if (property.beds < minBeds) {
        return false;
      }
    }

    if (filters.maxPrice) {
      const maxPrice = Number(filters.maxPrice);
      const targetPrice = isRent ? property.rentMonthly : property.price;
      if (targetPrice > maxPrice) {
        return false;
      }
    }

    return true;
  });
}

export function hasActiveFilters(filters: SearchFilters): boolean {
  return Boolean(filters.location || filters.minBeds || filters.maxPrice);
}
