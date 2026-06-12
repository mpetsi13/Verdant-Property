"use client";

import Link from "next/link";

export default function PopularSearches() {
  return (
    <section className="w-full bg-[#EAE7E2]/30 py-20 px-6 lg:px-8 border-b border-[#0f1115]/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <h2 className="font-serif text-2xl lg:text-3xl text-[#0f1115] font-light mb-10">
          Popular Rental Searches
        </h2>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <Link 
            href="/properties?mode=rent"
            className="group bg-[#F4F2EE]/50 border border-[#0f1115]/10 hover:border-[#9C8466] hover:bg-white/80 p-8 rounded-sm flex flex-col justify-between min-h-[140px] transition-all duration-300 cursor-pointer"
          >
            <h3 className="font-serif text-lg font-semibold text-[#0f1115] leading-tight">
              2 Bedroom House
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-[#0f1115]/60 group-hover:text-[#9C8466] font-semibold mt-6 transition-colors inline-block w-fit">
              Explore Listings &rarr;
            </span>
          </Link>

          {/* Card 2 */}
          <Link 
            href="/properties?mode=rent"
            className="group bg-[#F4F2EE]/50 border border-[#0f1115]/10 hover:border-[#9C8466] hover:bg-white/80 p-8 rounded-sm flex flex-col justify-between min-h-[140px] transition-all duration-300 cursor-pointer"
          >
            <h3 className="font-serif text-lg font-semibold text-[#0f1115] leading-tight">
              3 Bedroom House
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-[#0f1115]/60 group-hover:text-[#9C8466] font-semibold mt-6 transition-colors inline-block w-fit">
              Explore Listings &rarr;
            </span>
          </Link>

          {/* Card 3 */}
          <Link 
            href="/properties?mode=rent"
            className="group bg-[#F4F2EE]/50 border border-[#0f1115]/10 hover:border-[#9C8466] hover:bg-white/80 p-8 rounded-sm flex flex-col justify-between min-h-[140px] transition-all duration-300 cursor-pointer"
          >
            <h3 className="font-serif text-lg font-semibold text-[#0f1115] leading-tight">
              4 Bedroom Family Home
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-[#0f1115]/60 group-hover:text-[#9C8466] font-semibold mt-6 transition-colors inline-block w-fit">
              Explore Listings &rarr;
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
}
