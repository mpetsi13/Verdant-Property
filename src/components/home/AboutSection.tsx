"use client";

import { useTranslations } from "@/context/LocaleContext";

export default function AboutSection() {
  const { t } = useTranslations();

  return (
    <section
      id="about"
      className="bg-transparent px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-6 h-px w-16 bg-[#9C8466]" />
        <h2 className="font-serif text-3xl text-[#0f1115]">
          {t("about.title")}
        </h2>
        <p className="mt-6 text-base font-light leading-relaxed text-[#0f1115]/80">
          {t("about.body")}
        </p>
      </div>
    </section>
  );
}
