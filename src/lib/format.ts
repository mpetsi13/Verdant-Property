import type { PropertyStatus } from "@/types/property";

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatSqft(saft: number): string {
  return `${new Intl.NumberFormat("en-GB").format(saft)} sq ft`;
}

export function formatRentRates(rentMonthly: number): string {
  const weekly = Math.round(rentMonthly / 4.33);
  return `${formatPrice(rentMonthly)} pm / ${formatPrice(weekly)} pw`;
}

export function formatStatus(status: PropertyStatus): string {
  return status === "available" ? "Available" : "Under Offer";
}
