export type PropertyStatus = "available" | "under_offer";

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  beds: number;
  baths: number;
  saft: number;
  imageUrl: string;
  description: string;
  status: PropertyStatus;
  rentMonthly: number;
  tenure?: "Freehold" | "Leasehold";
}
