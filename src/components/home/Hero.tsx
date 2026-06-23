"use client";

import AccreditationBadges from "@/components/home/AccreditationBadges";
import SearchHub from "@/components/home/SearchHub";
import { useTranslations } from "@/context/LocaleContext";

export default function Hero() {
  const { t } = useTranslations();

  return (
    <section className="relative min-h-[90vh]">
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-living-room.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      <div className="relative mx-auto flex min-h-[90vh] w-full max-w-7xl flex-col justify-end gap-10 px-6 pb-16 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-8 lg:pb-0">
        <div className="lg:max-w-xl lg:shrink-0">
          <div className="rounded-xl border border-white/10 bg-black/30 p-8 backdrop-blur-md">
            <h1 className="font-serif text-4xl leading-[1.15] tracking-wide text-white sm:text-5xl lg:text-6xl">
              {t("hero.headline")}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 md:text-lg">
              {t("hero.subheadline")}
            </p>
            <AccreditationBadges />
          </div>
        </div>
        <div className="w-full lg:shrink-0 lg:self-center">
          <SearchHub />
          <p
            className="mt-5 text-center text-[10px] font-light uppercase tracking-[0.2em]"
            style={{ color: "#FFFFFF" }}
          >
            {t("hero.tagline")}
          </p>
        </div>
      </div>
    </section>
  );
}
