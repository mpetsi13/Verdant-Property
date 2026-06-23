import {
  convertFromGbp,
  type CurrencyCode,
  localeForLanguage,
} from "@/lib/currency";
import type { LanguageCode } from "@/lib/translations";
import type { PropertyStatus } from "@/types/property";

export interface FormatOptions {
  currency?: CurrencyCode;
  language?: LanguageCode;
}

function resolveLocale(options?: FormatOptions): {
  currency: CurrencyCode;
  locale: string;
} {
  return {
    currency: options?.currency ?? "GBP",
    locale: localeForLanguage(options?.language ?? "EN"),
  };
}

export function formatPrice(amountGbp: number, options?: FormatOptions): string {
  const { currency, locale } = resolveLocale(options);
  const amount = convertFromGbp(amountGbp, currency);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSqft(sqft: number, options?: FormatOptions): string {
  const locale = resolveLocale(options).locale;
  const label =
    options?.language === "FR"
      ? "pi²"
      : options?.language === "DE"
        ? "ft²"
        : "sq ft";
  return `${new Intl.NumberFormat(locale).format(sqft)} ${label}`;
}

export function formatRentRates(
  rentMonthlyGbp: number,
  options?: FormatOptions,
): string {
  const weeklyGbp = Math.round(rentMonthlyGbp / 4.33);
  const pm =
    options?.language === "FR"
      ? "mois"
      : options?.language === "DE"
        ? "Mon."
        : "pm";
  const pw =
    options?.language === "FR" ? "sem." : options?.language === "DE" ? "Wo." : "pw";
  return `${formatPrice(rentMonthlyGbp, options)} ${pm} / ${formatPrice(weeklyGbp, options)} ${pw}`;
}

const STATUS_LABELS: Record<
  LanguageCode,
  Record<PropertyStatus, string>
> = {
  EN: { available: "Available", under_offer: "Under Offer" },
  FR: { available: "Disponible", under_offer: "Sous offre" },
  DE: { available: "Verfügbar", under_offer: "Reserviert" },
};

export function formatStatus(
  status: PropertyStatus,
  options?: FormatOptions,
): string {
  const language = options?.language ?? "EN";
  return STATUS_LABELS[language][status];
}

export function formatStatusUppercase(
  status: PropertyStatus,
  options?: FormatOptions,
): string {
  return formatStatus(status, options).toUpperCase();
}

export function formatPriceCompact(
  amountGbp: number,
  options?: FormatOptions,
): string {
  const { currency } = resolveLocale(options);
  const amount = convertFromGbp(amountGbp, currency);
  const symbol = currency === "GBP" ? "£" : currency === "EUR" ? "€" : "$";

  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const formatted =
      millions % 1 === 0 ? String(millions) : millions.toFixed(1);
    return `${symbol}${formatted}M`;
  }
  if (amount >= 1_000) {
    const thousands = Math.round(amount / 1_000);
    return `${symbol}${thousands}K`;
  }
  return formatPrice(amountGbp, options);
}

export function formatBedrooms(beds: number, language: LanguageCode = "EN"): string {
  if (beds === 0) {
    return language === "FR" ? "Studio" : language === "DE" ? "Studio" : "Studio";
  }
  if (language === "FR") return `${beds} ch.`;
  if (language === "DE") return `${beds} Schlafz.`;
  return `${beds} beds`;
}
