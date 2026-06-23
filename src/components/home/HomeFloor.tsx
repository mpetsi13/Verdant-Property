"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "@/context/LocaleContext";
import { getPropertyImageUrl, properties } from "@/lib/properties";

const CONTACT_EMAIL = "mailto:enquiries@verdantproperty.co.uk?subject=Verdant%20Property%20enquiry";

export default function HomeFloor({ mode = "buy" }: { mode?: "buy" | "rent" }) {
  const { t } = useTranslations();
  const isRent = mode === "rent";

  const cardImages = [
    getPropertyImageUrl(properties[0] ?? { imageUrl: "" }),
    getPropertyImageUrl(properties[5] ?? { imageUrl: "" }),
    getPropertyImageUrl(properties[7] ?? { imageUrl: "" }),
  ];

  const serviceCards = [
    {
      image: cardImages[0],
      title: isRent ? t("homeFloor.card1TitleRent") : t("homeFloor.card1TitleBuy"),
      desc: isRent ? t("homeFloor.card1DescRent") : t("homeFloor.card1DescBuy"),
      href: isRent ? "/properties?mode=rent" : "/properties",
      cta: isRent ? t("homeFloor.card1CtaRent") : t("homeFloor.card1CtaBuy"),
    },
    {
      image: cardImages[1],
      title: isRent ? t("homeFloor.card2TitleRent") : t("homeFloor.card2TitleBuy"),
      desc: isRent ? t("homeFloor.card2DescRent") : t("homeFloor.card2DescBuy"),
      href: isRent ? "/properties?mode=rent" : "/properties",
      cta: isRent ? t("homeFloor.card2CtaRent") : t("homeFloor.card2CtaBuy"),
    },
    {
      image: cardImages[2],
      title: isRent ? t("homeFloor.card3TitleRent") : t("homeFloor.card3TitleBuy"),
      desc: isRent ? t("homeFloor.card3DescRent") : t("homeFloor.card3DescBuy"),
      href: isRent ? "/properties?mode=rent" : CONTACT_EMAIL,
      cta: isRent ? t("homeFloor.card3CtaRent") : t("homeFloor.card3CtaBuy"),
    },
  ];

  return (
    <div className="w-full bg-transparent">
      <section className="border-t border-charcoal/10 py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h4 className="text-[10px] font-semibold tracking-widest text-charcoal uppercase border-b border-charcoal/10 pb-4 mb-2">
              {t("homeFloor.servicesTitle")}
            </h4>
            {serviceCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col sm:flex-row gap-5 bg-ivory/10 border border-charcoal/5 p-5 rounded-md items-start"
              >
                <div className="relative w-full sm:w-28 shrink-0 rounded aspect-[16/10] border border-charcoal/5 overflow-hidden">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-base font-medium text-charcoal">
                    {card.title}
                  </h3>
                  <p className="text-xs text-charcoal/70 font-light mt-1.5 leading-relaxed">
                    {card.desc}
                  </p>
                  <Link
                    href={card.href}
                    className="text-[9px] uppercase tracking-widest text-charcoal hover:text-gold font-semibold mt-3.5 transition-colors inline-block w-fit"
                  >
                    {card.cta} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-ivory/40 p-6 md:p-8 rounded-md border border-charcoal/5 h-full">
            <h4 className="mb-6 text-[10px] font-semibold uppercase tracking-widest text-charcoal border-b border-charcoal/10 pb-4">
              {t("homeFloor.browseByArea")}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8">
              <div>
                <h5 className="text-[9px] font-semibold tracking-widest text-charcoal uppercase">
                  {t("homeFloor.areas")}
                </h5>
                <div className="flex flex-col gap-2.5 mt-4">
                  <Link href="/properties" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.london")}
                  </Link>
                  <Link href="/properties" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.homeCounties")}
                  </Link>
                  <Link href="/properties?mode=rent" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.rentals")}
                  </Link>
                </div>
              </div>

              <div>
                <h5 className="text-[9px] font-semibold tracking-widest text-charcoal uppercase">
                  {t("homeFloor.services")}
                </h5>
                <div className="flex flex-col gap-2.5 mt-4">
                  <Link href={CONTACT_EMAIL} className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.acquisitions")}
                  </Link>
                  <Link href="/properties" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.offMarket")}
                  </Link>
                  <Link href="/properties" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.valuation")}
                  </Link>
                </div>
              </div>

              <div>
                <h5 className="text-[9px] font-semibold tracking-widest text-charcoal uppercase">
                  {t("homeFloor.aboutUs")}
                </h5>
                <div className="flex flex-col gap-2.5 mt-4">
                  <Link href="#about" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.ourStory")}
                  </Link>
                  <Link href="#about" className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.partners")}
                  </Link>
                  <Link href={CONTACT_EMAIL} className="text-xs text-charcoal/60 hover:text-gold transition-colors leading-relaxed font-light">
                    {t("homeFloor.contact")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
