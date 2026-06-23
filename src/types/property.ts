import type { LanguageCode } from "@/lib/translations";

export type PropertyStatus = "available" | "under_offer";
export type ListingMode = "buy" | "rent";
export type PropertyKind =
  | "studio"
  | "flat"
  | "terraced"
  | "semi-detached"
  | "detached"
  | "maisonette"
  | "townhouse";

export type LocalizedText = Record<LanguageCode, string>;

export interface Property {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  listingMode: ListingMode;
  propertyType: PropertyKind;
  price: number;
  rentMonthly: number;
  location: string;
  beds: number;
  baths: number;
  sqft: number;
  lat: number;
  lng: number;
  imageUrl: string;
  status: PropertyStatus;
  tenure?: "Freehold" | "Leasehold";
}
