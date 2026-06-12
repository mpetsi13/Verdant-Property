"use client";

import Link from "next/link";

export default function HomeFloor({ mode = "buy" }: { mode?: "buy" | "rent" }) {
  const isRent = mode === "rent";

  return (
    <div className="w-full bg-transparent">
      
      {/* BALANCED GRID LAYOUT FOR SEARCH & DIRECTORY PAGES */}
      <section className="border-t border-[#0f1115]/10 py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Informational Showcase Cards (Promotional Grid) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h4 className="text-[10px] font-semibold tracking-widest text-[#0f1115] uppercase border-b border-[#0f1115]/10 pb-4 mb-2">
              Our Services
            </h4>
            
            {/* Card 1 */}
            <div className="flex flex-col sm:flex-row gap-5 bg-[#EAE7E2]/10 border border-[#0f1115]/5 p-5 rounded-md items-start">
              <div className="w-full sm:w-28 shrink-0 rounded bg-[#EAE7E2]/50 aspect-[16/10] border border-[#0f1115]/5 flex items-center justify-center text-[#0f1115]/30 text-[9px] tracking-wider uppercase font-medium">
                {isRent ? "Guides" : "Showcase"}
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-base font-medium text-[#0f1115]">
                  {isRent ? "Renting Guide" : "Private Collection"}
                </h3>
                <p className="text-xs text-[#0f1115]/70 font-light mt-1.5 leading-relaxed">
                  {isRent 
                    ? "Your complete step-by-step path to securing a premium home."
                    : "Browse exclusive real estate before it reaches the open market."}
                </p>
                <Link href={isRent ? "/properties?mode=rent" : "/properties"} className="text-[9px] uppercase tracking-widest text-[#0f1115] hover:text-[#9C8466] font-semibold mt-3.5 transition-colors inline-block w-fit">
                  {isRent ? "Read guides" : "See the registry"} &rarr;
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col sm:flex-row gap-5 bg-[#EAE7E2]/10 border border-[#0f1115]/5 p-5 rounded-md items-start">
              <div className="w-full sm:w-28 shrink-0 rounded bg-[#EAE7E2]/50 aspect-[16/10] border border-[#0f1115]/5 flex items-center justify-center text-[#0f1115]/30 text-[9px] tracking-wider uppercase font-medium">
                {isRent ? "Security" : "Valuation"}
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-base font-medium text-[#0f1115]">
                  {isRent ? "Deposit Protection" : "Instant Valuation"}
                </h3>
                <p className="text-xs text-[#0f1115]/70 font-light mt-1.5 leading-relaxed">
                  {isRent
                    ? "Rest assured that your holding funds are secure throughout your lease."
                    : "Get a clear estimate of your property’s current market value."}
                </p>
                <Link href={isRent ? "/properties?mode=rent" : "/properties"} className="text-[9px] uppercase tracking-widest text-[#0f1115] hover:text-[#9C8466] font-semibold mt-3.5 transition-colors inline-block w-fit">
                  {isRent ? "View scheme" : "Check your value"} &rarr;
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col sm:flex-row gap-5 bg-[#EAE7E2]/10 border border-[#0f1115]/5 p-5 rounded-md items-start">
              <div className="w-full sm:w-28 shrink-0 rounded bg-[#EAE7E2]/50 aspect-[16/10] border border-[#0f1115]/5 flex items-center justify-center text-[#0f1115]/30 text-[9px] tracking-wider uppercase font-medium">
                {isRent ? "Concierge" : "Advisory"}
              </div>
              <div className="flex-1">
                <h3 className="font-serif text-base font-medium text-[#0f1115]">
                  {isRent ? "Concierge Lettings" : "Client Advisory"}
                </h3>
                <p className="text-xs text-[#0f1115]/70 font-light mt-1.5 leading-relaxed">
                  {isRent
                    ? "Experience fully managed rental properties with dedicated concierge service."
                    : "Speak directly with our team to guide your acquisition strategy."}
                </p>
                <Link href={isRent ? "/properties?mode=rent" : "#contact"} className="text-[9px] uppercase tracking-widest text-[#0f1115] hover:text-[#9C8466] font-semibold mt-3.5 transition-colors inline-block w-fit">
                  {isRent ? "Browse rent" : "Message desk"} &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Right Side: Quick-Link Categories Navigation Grid */}
          <div className="lg:col-span-5 bg-[#EAE7E2]/40 p-6 md:p-8 rounded-md border border-[#0f1115]/5 h-full">
            <h4 className="text-[10px] font-semibold tracking-widest text-[#0f1115] uppercase border-b border-[#0f1115]/10 pb-4 mb-6">
              Navigation Tree
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8">
              
              {/* Column 1 */}
              <div>
                <h5 className="text-[9px] font-semibold tracking-widest text-[#0f1115] uppercase">
                  PORTFOLIO REGIONS
                </h5>
                <div className="flex flex-col gap-2.5 mt-4">
                  <Link href="/properties" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    London Portfolio
                  </Link>
                  <Link href="/properties" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Home Counties Estates
                  </Link>
                  <Link href="/properties?mode=rent" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    High-Yield Rental Properties
                  </Link>
                </div>
              </div>

              {/* Column 2 */}
              <div>
                <h5 className="text-[9px] font-semibold tracking-widest text-[#0f1115] uppercase">
                  CLIENT SERVICES
                </h5>
                <div className="flex flex-col gap-2.5 mt-4">
                  <Link href="#contact" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Private Acquisitions Desk
                  </Link>
                  <Link href="#contact" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Off-Market Client Register
                  </Link>
                  <Link href="/properties" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Instant Digital Valuation
                  </Link>
                </div>
              </div>

              {/* Column 3 */}
              <div>
                <h5 className="text-[9px] font-semibold tracking-widest text-[#0f1115] uppercase">
                  OUR COMPANY
                </h5>
                <div className="flex flex-col gap-2.5 mt-4">
                  <Link href="#about" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Corporate Governance
                  </Link>
                  <Link href="#about" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Accredited Partners
                  </Link>
                  <Link href="#contact" className="text-xs text-[#0f1115]/60 hover:text-[#9C8466] transition-colors leading-relaxed font-light">
                    Contact Registry
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. MOBILE STORE ACQUISITION FLOOR */}
      <section className="border-t border-[#0f1115]/10 py-12 flex flex-wrap justify-center items-center gap-4 bg-[#EAE7E2]/10">
        <a 
          href="#appstore" 
          className="border border-[#0f1115] hover:bg-[#0f1115] hover:text-white transition-all py-2 px-5 rounded-sm w-44 flex items-center gap-3 cursor-pointer"
          onClick={(e) => e.preventDefault()}
        >
          <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94.99.08 2.16-.52 2.82-1.33z"/>
          </svg>
          <div className="text-left leading-tight">
            <p className="text-[6px] uppercase tracking-wider opacity-60">Download on the</p>
            <p className="text-[10px] font-semibold tracking-wide">App Store</p>
          </div>
        </a>
        <a 
          href="#playstore" 
          className="border border-[#0f1115] hover:bg-[#0f1115] hover:text-white transition-all py-2 px-5 rounded-sm w-44 flex items-center gap-3 cursor-pointer"
          onClick={(e) => e.preventDefault()}
        >
          <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
          <div className="text-left leading-tight">
            <p className="text-[6px] uppercase tracking-wider opacity-60">Get it on</p>
            <p className="text-[10px] font-semibold tracking-wide">Google Play</p>
          </div>
        </a>
      </section>

    </div>
  );
}
