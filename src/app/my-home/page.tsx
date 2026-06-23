"use client";

import Link from "next/link";
import Image from "next/image";
import DirectoryFeedCard from "@/components/directory/DirectoryFeedCard";
import { useFormat, useLanguage } from "@/context/LocaleContext";
import { useShortlist } from "@/context/ShortlistContext";
import { getLocalizedProperty, getPropertyImageUrl, properties } from "@/lib/properties";

export default function MyHomePortal() {
  const { shortlist, recentlyViewed } = useShortlist();
  const { language } = useLanguage();
  const { formatPrice } = useFormat();

  // Look up full details for shortlisted properties
  const savedListings = properties.filter((prop) => shortlist.has(prop.id));

  // Look up full details for recently viewed properties, maintaining historical order
  const viewedListings = recentlyViewed
    .map((id) => properties.find((prop) => prop.id === id))
    .filter((prop): prop is typeof properties[number] => !!prop);

  return (
    <div className="min-h-screen bg-[#F4F2EE] pt-28 pb-24 px-6 lg:px-16">
      <div className="mx-auto max-w-7xl">
        {/* Personal Dashboard Header */}
        <div className="border-b border-[#0f1115]/10 pb-10">
          <p className="tracking-[0.2em] text-[10px] uppercase text-[#0f1115]/40 font-semibold">
            Verdant Client Portal
          </p>
          <h1 className="font-serif text-3xl lg:text-4xl text-[#0f1115] font-light mt-2">
            My Portfolio
          </h1>
          <p className="text-xs text-[#0f1115]/60 font-light mt-3 max-w-xl leading-relaxed">
            Welcome to your private curation space. Here you can review saved residences and backtrack through your search history of high-net-worth real estate.
          </p>
        </div>

        {/* Section 1: Saved Portfolio Grid */}
        <div className="mt-16">
          <h2 className="font-serif text-2xl text-[#0f1115] font-light">
            Saved Residences
          </h2>
          <p className="tracking-[0.15em] text-[10px] uppercase text-[#0f1115]/40 font-semibold mt-1 mb-8">
            Your shortlisted properties ({savedListings.length})
          </p>

          {savedListings.length === 0 ? (
            <div className="text-center py-20 bg-[#EAE7E2]/40 border border-[#0f1115]/10 rounded-xl px-6">
              <h3 className="font-serif text-xl text-[#0f1115] font-light">
                Your portfolio is empty
              </h3>
              <p className="text-xs text-[#0f1115]/60 mt-2 max-w-sm mx-auto">
                Explore our curated collection of luxury homes to start building your shortlist.
              </p>
              <Link
                href="/properties"
                className="inline-block mt-6 border border-[#0f1115] bg-[#0f1115] text-[#F4F2EE] px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-all hover:bg-[#9C8466] hover:border-[#9C8466] hover:text-[#0f1115] cursor-pointer"
              >
                Explore Properties
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {savedListings.map((property) => (
                <DirectoryFeedCard
                  key={property.id}
                  property={property}
                  density={2}
                />
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Recently Viewed Carousel */}
        <div className="mt-20 border-t border-[#0f1115]/10 pt-16">
          <h2 className="font-serif text-2xl text-[#0f1115] font-light">
            Recently Viewed
          </h2>
          <p className="tracking-[0.15em] text-[10px] uppercase text-[#0f1115]/40 font-semibold mt-1 mb-8">
            Backtrack through previously evaluated properties
          </p>

          {viewedListings.length === 0 ? (
            <p className="text-sm text-[#0f1115]/40 font-light italic">
              No browsing history yet. Hover over listings in the directory to track your history.
            </p>
          ) : (
            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory">
              {viewedListings.map((prop) => {
                const localized = getLocalizedProperty(prop, language);
                const priceDisplay =
                  prop.listingMode === "rent"
                    ? formatPrice(prop.rentMonthly)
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
                        alt={localized.title}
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
                        {localized.title}
                      </h4>
                      <p className="font-serif text-sm text-[#0f1115] font-medium mt-1">
                        {priceDisplay}
                      </p>
                    </div>
                  </Link>
                </div>
              )})}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
