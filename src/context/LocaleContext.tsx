"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CurrencyCode } from "@/lib/currency";
import {
  formatBedrooms,
  formatPrice,
  formatPriceCompact,
  formatRentRates,
  formatSqft,
  formatStatus,
  formatStatusUppercase,
} from "@/lib/format";
import { TRANSLATIONS, type LanguageCode } from "@/lib/translations";

interface LocaleContextValue {
  language: LanguageCode;
  currency: CurrencyCode;
  setLanguage: (code: LanguageCode) => void;
  setCurrency: (code: CurrencyCode) => void;
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const value = path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
  return typeof value === "string" ? value : path;
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("EN");
  const [currency, setCurrencyState] = useState<CurrencyCode>("GBP");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("verdant-language") as LanguageCode | null;
    const savedCurrency = localStorage.getItem("verdant-currency") as CurrencyCode | null;
    if (savedLanguage && TRANSLATIONS[savedLanguage]) {
      setLanguageState(savedLanguage);
    }
    if (savedCurrency) {
      setCurrencyState(savedCurrency);
    }
  }, []);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    localStorage.setItem("verdant-language", code);
  }, []);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    localStorage.setItem("verdant-currency", code);
  }, []);

  const t = useCallback(
    (key: string) => getNestedValue(TRANSLATIONS[language] as Record<string, unknown>, key),
    [language],
  );

  const value = useMemo(
    () => ({ language, currency, setLanguage, setCurrency, t }),
    [language, currency, setLanguage, setCurrency, t],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
}

export function useLanguage() {
  const { language, setLanguage } = useLocale();
  return { language, setLanguage };
}

export function useTranslations() {
  const { t, language } = useLocale();
  return { t, language };
}

export function useFormat() {
  const { currency, language } = useLocale();
  return {
    currency,
    language,
    formatPrice: (amountGbp: number) => formatPrice(amountGbp, { currency, language }),
    formatRentRates: (rentMonthlyGbp: number) =>
      formatRentRates(rentMonthlyGbp, { currency, language }),
    formatSqft: (sqft: number) => formatSqft(sqft, { language }),
    formatStatus: (status: Parameters<typeof formatStatus>[0]) =>
      formatStatus(status, { language }),
    formatStatusUppercase: (status: Parameters<typeof formatStatus>[0]) =>
      formatStatusUppercase(status, { language }),
    formatPriceCompact: (amountGbp: number) =>
      formatPriceCompact(amountGbp, { currency, language }),
    formatBedrooms: (beds: number) => formatBedrooms(beds, language),
  };
}
