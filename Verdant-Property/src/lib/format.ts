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
