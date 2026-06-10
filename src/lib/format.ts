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

export function formatStatusUppercase(status: PropertyStatus): string {
  return status === "available" ? "AVAILABLE" : "UNDER OFFER";
}

export function formatPriceCompact(price: number): string {
  if (price >= 1_000_000) {
    const millions = price / 1_000_000;
    const formatted =
      millions % 1 === 0 ? String(millions) : millions.toFixed(1);
    return `£${formatted}M`;
  }
  if (price >= 1_000) {
    const thousands = Math.round(price / 1_000);
    return `£${thousands}K`;
  }
  return formatPrice(price);
}
