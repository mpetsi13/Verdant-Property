"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "@/context/LocaleContext";

export default function Footer() {
  const pathname = usePathname();
  const { t } = useTranslations();
  const isDirectory = pathname === "/properties";

  if (isDirectory) {
    return (
      <footer
        id="contact"
        className="border-t border-charcoal/10 bg-alabaster px-6 py-4 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="font-serif text-sm tracking-[0.12em] text-charcoal/80">
            Verdant Property
          </p>
          <div className="flex flex-col gap-1 text-[10px] uppercase tracking-[0.15em] text-charcoal/50 font-semibold sm:flex-row sm:gap-6 sm:text-right">
            <a
              href={`mailto:${t("contact.email")}`}
              className="text-charcoal/70 transition-colors hover:text-gold"
            >
              {t("contact.email")}
            </a>
            <a
              href="tel:+442079460958"
              className="text-charcoal/70 transition-colors hover:text-gold"
            >
              {t("contact.phone")}
            </a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact" className="bg-alabaster border-t border-charcoal/10">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-lg tracking-[0.15em] text-charcoal/80">
              Verdant Property
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-charcoal/40 font-semibold">
              {t("footer.tagline")}
            </p>
          </div>
          <div className="text-[10px] uppercase tracking-[0.15em] text-charcoal/40 font-semibold md:text-right">
            <a
              href={`mailto:${t("contact.email")}`}
              className="text-charcoal/70 transition-colors hover:text-gold"
            >
              {t("contact.email")}
            </a>
            <p className="mt-1">
              <a
                href="tel:+442079460958"
                className="text-charcoal/70 transition-colors hover:text-gold"
              >
                {t("contact.phone")}
              </a>
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-charcoal/10 pt-6 text-[10px] uppercase tracking-[0.15em] text-charcoal/40 font-semibold">
          <p>
            &copy; {new Date().getFullYear()} Verdant Property. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
