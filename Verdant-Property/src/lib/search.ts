import type { Property } from "@/types/property";

export interface SearchFilters {
  location?: string;
  minBeds?: string;
  maxPrice?: string;
  mode?: string;
}

export function filterProperties(
  properties: Property[],
  filters: SearchFilters
): Property[] {
  return properties.filter((property) => {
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
      if (property.price > maxPrice) {
        return false;
      }
    }

    return true;
  });
}

export function hasActiveFilters(filters: SearchFilters): boolean {
  return Boolean(filters.location || filters.minBeds || filters.maxPrice);
}
