export type CurrencyCode = "GBP" | "EUR" | "USD";

export const CURRENCY_OPTIONS: { value: CurrencyCode; label: string }[] = [
  { value: "GBP", label: "GBP £" },
  { value: "EUR", label: "EUR €" },
  { value: "USD", label: "USD $" },
];

/** Fixed display rates from GBP base (not live FX). */
export const GBP_TO_CURRENCY: Record<CurrencyCode, number> = {
  GBP: 1,
  EUR: 1.17,
  USD: 1.27,
};

export function convertFromGbp(amountGbp: number, currency: CurrencyCode): number {
  return Math.round(amountGbp * GBP_TO_CURRENCY[currency]);
}

export function localeForLanguage(language: string): string {
  switch (language) {
    case "FR":
      return "fr-FR";
    case "DE":
      return "de-DE";
    default:
      return "en-GB";
  }
}
