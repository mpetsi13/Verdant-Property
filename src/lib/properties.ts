import propertiesData from "@/data/properties.json";
import type { LanguageCode } from "@/lib/translations";
import type { ListingMode, LocalizedText, Property } from "@/types/property";

export const properties = propertiesData as Property[];

export const DEFAULT_PROPERTY_IMAGE = "/images/hero-living-room.png";

export function getPropertyImageUrl(property: Pick<Property, "imageUrl">): string {
  return property.imageUrl || DEFAULT_PROPERTY_IMAGE;
}

export function getPropertyById(id: string): Property | undefined {
  const baseId = id.split("-page-")[0];
  return properties.find((property) => property.id === baseId);
}

export function getLocalizedText(text: LocalizedText, language: LanguageCode): string {
  return text[language] ?? text.EN;
}

export function getLocalizedProperty(property: Property, language: LanguageCode) {
  return {
    ...property,
    title: getLocalizedText(property.title, language),
    description: getLocalizedText(property.description, language),
  };
}

export type LocalizedProperty = ReturnType<typeof getLocalizedProperty>;

export function getPropertiesByMode(mode: ListingMode): Property[] {
  return properties.filter((property) => property.listingMode === mode);
}

export function getFeaturedProperties(limit = 6): Property[] {
  return properties.slice(0, limit);
}
