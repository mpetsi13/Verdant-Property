"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { useFormat, useLanguage, useTranslations } from "@/context/LocaleContext";
import { useShortlist } from "@/context/ShortlistContext";
import { getLocalizedProperty, getPropertyImageUrl, properties } from "@/lib/properties";

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { isShortlisted, toggleShortlist } = useShortlist();
  const { language } = useLanguage();
  const { t } = useTranslations();
  const { formatPrice, formatRentRates, formatSqft, formatBedrooms } = useFormat();

  // Find the requested property
  const property = useMemo(() => {
    return properties.find((p) => p.id === id);
  }, [id]);

  // Find 3 similar properties (excluding the current one)
  const similarProperties = useMemo(() => {
    if (!property) return [];
    return properties
      .filter(
        (p) =>
          p.id !== property.id &&
          p.listingMode === property.listingMode &&
          p.beds === property.beds,
      )
      .slice(0, 3);
  }, [property]);

  // Affordability Calculator States
  const [purchasePrice, setPurchasePrice] = useState<number>(property?.price || 425000);
  const [downPayment, setDownPayment] = useState<number>((property?.price || 425000) * 0.2);
  const [interestRate, setInterestRate] = useState<number>(4.5);
  const [loanTerm, setLoanTerm] = useState<number>(25);

  // Sync state if property changes
  useEffect(() => {
    if (property) {
      /* eslint-disable react-hooks/set-state-in-effect */
      setPurchasePrice(property.price);
      setDownPayment(property.price * 0.2);
      /* eslint-enable react-hooks/set-state-in-effect */
    }
  }, [property]);

  // Calculate dynamic monthly cost
  const monthlyPayment = useMemo(() => {
    const loanAmount = purchasePrice - downPayment;
    if (loanAmount <= 0) return 0;
    
    const monthlyRate = (interestRate / 100) / 12;
    const totalPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      return loanAmount / totalPayments;
    }

    return (
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1)
    );
  }, [purchasePrice, downPayment, interestRate, loanTerm]);

  if (!property) {
    return (
      <div className="min-h-screen bg-alabaster pt-32 pb-24 px-6 text-center">
        <h2 className="font-serif text-2xl text-charcoal font-light">
          {t("property.notFound")}
        </h2>
        <p className="text-sm text-charcoal/50 mt-2">
          {t("property.notFoundDesc")}
        </p>
        <Link
          href="/properties"
          className="inline-block mt-6 border border-charcoal bg-charcoal text-alabaster px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] hover:bg-gold hover:border-gold hover:text-charcoal transition-colors"
        >
          {t("property.returnToDirectory")}
        </Link>
      </div>
    );
  }

  const isSaved = isShortlisted(property.id);
  const localized = getLocalizedProperty(property, language);
  const isRent = property.listingMode === "rent";
  const enquireSubject = encodeURIComponent(
    `${isRent ? "Rental enquiry" : "Purchase enquiry"}: ${localized.title}`,
  );
  const viewingSubject = encodeURIComponent(
    `Viewing request: ${localized.title} (${property.id})`,
  );
  const priceDisplay = isRent
    ? formatRentRates(property.rentMonthly)
    : formatPrice(property.price);

  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-28 pb-24 px-6 lg:px-16">
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row gap-12 relative">
        
        {/* Left Column — Main Content Canvas */}
        <div className="lg:w-2/3 flex flex-col gap-10">
          
          {/* Main Hero Lookbook Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAE7E2] shadow-sm">
            <Image
              src={getPropertyImageUrl(property)}
              alt={localized.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 70vw"
              className="object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
            {/* Heart Save button overlay */}
            <button
              type="button"
              onClick={() => toggleShortlist(property.id)}
              className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/20 backdrop-blur-sm text-white transition-all duration-300 hover:scale-110 hover:bg-black/40 cursor-pointer"
              aria-label={isSaved ? "Remove from saved" : "Save property"}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={isSaved ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.5"
                className="transition-colors duration-300"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>
          </div>

          {/* Luxury Feature Tags Micro-Grid */}
          <div className="flex flex-wrap gap-2 py-4 border-b border-[#0f1115]/10">
            {["Gated Community", "Concierge Service", "Balcony & Terrace", "Private Parking", "Underfloor Heating", "Landscaped Gardens"].map((tag) => (
              <span
                key={tag}
                className="text-[8px] font-semibold tracking-[0.15em] uppercase text-[#0f1115]/50 bg-[#EAE7E2]/50 px-3 py-1.5 border border-[#0f1115]/10 rounded-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Heading Details */}
          <div>
            <p className="tracking-[0.15em] text-[10px] uppercase text-charcoal/40 font-semibold">
              {property.status === "available"
                ? t("property.available").toUpperCase()
                : t("property.underOffer").toUpperCase()}
            </p>
            <h1 className="font-serif text-3xl lg:text-4xl text-[#0f1115] font-light leading-tight mt-2">
              {localized.title}
            </h1>
            <p className="font-serif text-2xl text-[#0f1115] font-medium tracking-wide mt-3">
              {priceDisplay}
            </p>

            {/* Core Specs Grid */}
            <div className="grid grid-cols-3 gap-6 py-6 mt-8 border-y border-[#0f1115]/10">
              <div className="text-center lg:text-left">
                <p className="text-[9px] uppercase tracking-widest text-charcoal/40 font-semibold">{t("property.bedrooms")}</p>
                <p className="font-serif text-2xl text-[#0f1115] mt-1 font-light">{formatBedrooms(property.beds)}</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-[9px] uppercase tracking-widest text-charcoal/40 font-semibold">{t("property.bathrooms")}</p>
                <p className="font-serif text-2xl text-[#0f1115] mt-1 font-light">{property.baths}</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-[9px] uppercase tracking-widest text-charcoal/40 font-semibold">{t("property.totalArea")}</p>
                <p className="font-serif text-2xl text-[#0f1115] mt-1 font-light">{formatSqft(property.sqft)}</p>
              </div>
            </div>
          </div>

          {/* Narrative Overview */}
          <div>
            <h3 className="font-serif text-lg text-[#0f1115] font-light">Description</h3>
            <p className="mt-4 text-[#0f1115]/70 text-sm font-light leading-relaxed whitespace-pre-line">
              {localized.description}
            </p>
          </div>

          {/* Interactive Transit & Education Matrix */}
          <div className="border-t border-[#0f1115]/10 pt-10">
            <h3 className="font-serif text-lg text-[#0f1115] font-light mb-6">Location & Connections</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Local Transit */}
              <div className="bg-[#EAE7E2]/40 border border-[#0f1115]/10 p-6 rounded-md">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#0f1115] mb-4">Local Travel & Transit</h4>
                <div className="flex flex-col gap-4 text-xs font-light text-[#0f1115]/75">
                  <div className="flex justify-between border-b border-[#0f1115]/10 pb-2">
                    <span>Bond Street Station (Jubilee/Elizabeth)</span>
                    <span className="font-medium text-[#0f1115]">0.2 miles (3 min walk)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#0f1115]/10 pb-2">
                    <span>Green Park Station (Piccadilly/Victoria)</span>
                    <span className="font-medium text-[#0f1115]">0.4 miles (6 min walk)</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span>London Heathrow Airport</span>
                    <span className="font-medium text-[#0f1115]">14.5 miles (35 min drive)</span>
                  </div>
                </div>
              </div>

              {/* Local Education */}
              <div className="bg-[#EAE7E2]/40 border border-[#0f1115]/10 p-6 rounded-md">
                <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#0f1115] mb-4">Education & Schools</h4>
                <div className="flex flex-col gap-4 text-xs font-light text-[#0f1115]/75">
                  <div className="flex justify-between border-b border-[#0f1115]/10 pb-2">
                    <span>The Westminster School (Outstanding)</span>
                    <span className="font-medium text-[#0f1115]">1.2 miles</span>
                  </div>
                  <div className="flex justify-between border-b border-[#0f1115]/10 pb-2">
                    <span>Queen&apos;s College London (Independent)</span>
                    <span className="font-medium text-[#0f1115]">0.8 miles</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span>Eton College (Independent)</span>
                    <span className="font-medium text-[#0f1115]">20.5 miles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Cost Affordability Calculator */}
          {!isRent && (
          <div className="border-t border-charcoal/10 pt-10">
            <h3 className="font-serif text-lg text-charcoal font-light mb-2">{t("property.affordability")}</h3>
            <p className="text-[9px] uppercase tracking-widest text-charcoal/40 mb-6 font-semibold">{t("property.monthlyPayment")}</p>
            
            <div className="bg-[#EAE7E2]/40 border border-[#0f1115]/10 p-6 rounded-md flex flex-col md:flex-row gap-8">
              {/* Sliders Control Panel */}
              <div className="flex-1 flex flex-col gap-5">
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#0f1115]/80 mb-2">
                    <span>{t("property.purchasePrice")}</span>
                    <span>{formatPrice(purchasePrice)}</span>
                  </div>
                  <input
                    type="range"
                    min={(property.price) * 0.5}
                    max={(property.price) * 1.5}
                    step={50000}
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(Number(e.target.value))}
                    className="w-full accent-[#0f1115] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium text-[#0f1115]/80 mb-2">
                    <span>{t("property.downPayment")}</span>
                    <span>{formatPrice(downPayment)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={purchasePrice * 0.9}
                    step={10000}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full accent-[#0f1115] cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-charcoal/40 mb-1 font-semibold">{t("property.interestRate")}</label>
                    <input
                      type="number"
                      step={0.1}
                      min={0.1}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full border border-[#0f1115]/10 rounded px-3 py-1.5 text-xs bg-[#F4F2EE] focus:outline-none focus:border-[#0f1115] text-[#0f1115]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest text-charcoal/40 mb-1 font-semibold">{t("property.termYears")}</label>
                    <input
                      type="number"
                      min={5}
                      max={40}
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full border border-[#0f1115]/10 rounded px-3 py-1.5 text-xs bg-[#F4F2EE] focus:outline-none focus:border-[#0f1115] text-[#0f1115]"
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Calculation Result */}
              <div className="md:w-1/3 flex flex-col justify-center items-center text-center bg-[#EAE7E2]/80 border border-[#0f1115]/10 p-6 rounded-md min-h-[160px]">
                <p className="text-[9px] uppercase tracking-[0.2em] font-semibold text-charcoal/40">{t("property.estimatedRepayments")}</p>
                <p className="font-serif text-3xl text-[#0f1115] mt-3 font-semibold">
                  {formatPrice(Math.round(monthlyPayment))}
                </p>
                <p className="text-[9px] uppercase tracking-widest text-charcoal/40 mt-1 font-semibold">{t("property.perMonth")}</p>
                <div className="w-8 h-px bg-[#0f1115]/10 mt-4 mb-2" />
                <p className="text-[9px] text-charcoal/60 leading-normal max-w-[150px] font-light">
                  {t("property.calculatorNote")}
                </p>
              </div>
            </div>
          </div>
          )}

          {/* Similar Properties Lookbook Track */}
          <div className="border-t border-charcoal/10 pt-16">
            <h3 className="font-serif text-2xl text-charcoal font-light">{t("property.similar")}</h3>
            <p className="tracking-[0.15em] text-[10px] uppercase text-[#0f1115]/40 font-semibold mt-1 mb-8">
              Explore similar Curated listings
            </p>

            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory">
              {similarProperties.map((prop) => {
                const similar = getLocalizedProperty(prop, language);
                const similarPrice =
                  prop.listingMode === "rent"
                    ? formatRentRates(prop.rentMonthly)
                    : formatPrice(prop.price);

                return (
                <div
                  key={prop.id}
                  className="min-w-[280px] w-[280px] snap-start group cursor-pointer"
                >
                  <Link href={`/properties/${prop.id}`}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE7E2]">
                      <Image
                        src={getPropertyImageUrl(prop)}
                        alt={similar.title}
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3">
                      <p className="tracking-[0.1em] text-[9px] uppercase text-[#0f1115]/40 font-semibold">
                        {prop.location}
                      </p>
                      <h4 className="font-serif text-base text-[#0f1115] mt-1 font-light leading-tight group-hover:text-[#9C8466] transition-colors">
                        {similar.title}
                      </h4>
                      <p className="font-serif text-sm text-[#0f1115] font-medium mt-1">
                        {similarPrice}
                      </p>
                    </div>
                  </Link>
                </div>
              )})}
            </div>
          </div>

        </div>

        {/* Right Column — Sticky Advisor Profile Sidebar */}
        <div className="lg:w-1/3">
          <div className="sticky top-28 self-start bg-[#EAE7E2]/50 border border-[#0f1115]/10 p-6 backdrop-blur-md flex flex-col gap-6 rounded-md">
            
            {/* Agency Contact Profile */}
            <div className="flex items-center gap-4 border-b border-[#0f1115]/10 pb-6">
              <div className="w-14 h-14 bg-[#0f1115] text-[#F4F2EE] flex items-center justify-center rounded-full font-serif text-xl font-light">
                CS
              </div>
              <div>
                <h4 className="font-serif text-base text-[#0f1115] font-medium">Charles Sterling</h4>
                <p className="text-[9px] uppercase tracking-widest text-[#0f1115]/40 mt-0.5 font-semibold">
                  Senior Private Advisor
                </p>
              </div>
            </div>

            {/* Advisor Message Pitch */}
            <div className="text-xs text-charcoal/60 leading-relaxed font-light">
              <p>{t("property.advisorPitch")}</p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:enquiries@verdantproperty.co.uk?subject=${viewingSubject}`}
                className="w-full text-center bg-charcoal border border-charcoal text-white hover:bg-gold hover:border-gold hover:text-charcoal transition-all duration-300 py-3 text-[10px] tracking-widest uppercase font-semibold cursor-pointer"
              >
                {t("property.bookViewing")}
              </a>
              <a
                href={`mailto:enquiries@verdantproperty.co.uk?subject=${enquireSubject}`}
                className="w-full text-center border-2 border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-alabaster transition-all duration-300 py-3 text-[10px] tracking-widest uppercase font-semibold cursor-pointer"
              >
                {t("property.enquire")}
              </a>
              <a
                href="tel:+442079460958"
                className="w-full text-center border border-charcoal/20 bg-transparent text-charcoal hover:border-charcoal transition-all duration-300 py-3 text-[10px] tracking-widest uppercase font-semibold cursor-pointer"
              >
                {t("property.callAgent")}
              </a>
            </div>

            {/* Quick Listing Info */}
            <div className="bg-[#EAE7E2]/40 p-4 border border-[#0f1115]/10 text-[9px] uppercase tracking-widest text-[#0f1115]/50 font-medium flex flex-col gap-2 rounded-sm">
              <div className="flex justify-between">
                <span>{t("property.reference")}</span>
                <span className="text-[#0f1115]/70 font-semibold">{property.id.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span>Descriptor</span>
                <span className="text-[#0f1115]/70 font-semibold">{localized.title.split(" ").slice(-1)[0]}</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
