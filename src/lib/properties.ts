import propertiesData from "@/data/properties.json";
import type { Property } from "@/types/property";

export const properties = propertiesData as Property[];

export function getPropertyById(id: string): Property | undefined {
  return properties.find((property) => property.id === id);
}
