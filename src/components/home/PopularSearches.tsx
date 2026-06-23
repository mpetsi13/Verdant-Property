"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "@/context/LocaleContext";
import { properties, getPropertyImageUrl } from "@/lib/properties";

const SEARCHES = [
  {
    labelKey: "popular.studio",
    href: "/properties?mode=rent&beds=studio",
    imageUrl: getPropertyImageUrl(properties.find((p) => p.id === "vp-001") ?? { imageUrl: "" }),
  },
  {
    labelKey: "popular.twoBed",
    href: "/properties?mode=buy&beds=2",
    imageUrl: getPropertyImageUrl(properties.find((p) => p.id === "vp-006") ?? { imageUrl: "" }),
  },
  {
    labelKey: "popular.threeBed",
    href: "/properties?mode=rent&beds=3",
    imageUrl: getPropertyImageUrl(properties.find((p) => p.id === "vp-008") ?? { imageUrl: "" }),
  },
  {
    labelKey: "popular.fiveBed",
    href: "/properties?mode=buy&beds=5",
    imageUrl: getPropertyImageUrl(properties.find((p) => p.id === "vp-012") ?? { imageUrl: "" }),
  },
  {
    labelKey: "popular.twoBed",
    href: "/properties?mode=rent&beds=2",
    imageUrl: getPropertyImageUrl(properties.find((p) => p.id === "vp-004") ?? { imageUrl: "" }),
  },
  {
    labelKey: "popular.threeBed",
    href: "/properties?mode=buy&beds=3",
    imageUrl: getPropertyImageUrl(properties.find((p) => p.id === "vp-010") ?? { imageUrl: "" }),
  },
];

export default function PopularSearches() {
  const { t } = useTranslations();

  return (
    <section className="w-full border-b border-charcoal/10 bg-ivory/30 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 font-serif text-2xl font-light text-charcoal lg:text-3xl">
          {t("popular.title")}
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SEARCHES.map((item, index) => (
            <Link
              key={`${item.href}-${index}`}
              href={item.href}
              className="group flex min-h-[220px] cursor-pointer flex-col overflow-hidden rounded-sm border border-charcoal/10 bg-alabaster/50 transition-all duration-300 hover:border-gold hover:bg-white/80"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                <Image
                  src={item.imageUrl}
                  alt={t(item.labelKey)}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <h3 className="font-serif text-lg font-semibold leading-tight text-charcoal">
                  {t(item.labelKey)}
                </h3>
                <span className="mt-4 inline-block w-fit text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 transition-colors group-hover:text-gold">
                  {t("popular.explore")} &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
