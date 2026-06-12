"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/properties") return null;

  return (
    <footer id="contact" className="bg-[#F4F2EE] border-t border-[#0f1115]/10">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-lg tracking-[0.15em] text-[#0f1115]/80">
              Verdant Property
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-[#0f1115]/40 font-semibold">
              Exceptional homes across the United Kingdom
            </p>
          </div>
          <div className="text-[10px] uppercase tracking-[0.15em] text-[#0f1115]/40 font-semibold md:text-right">
            <p className="text-[#0f1115]/70">enquiries@verdantproperty.co.uk</p>
            <p className="mt-1 text-[#0f1115]/70">+44 (0)20 7946 0958</p>
          </div>
        </div>
        <div className="mt-10 border-t border-[#0f1115]/10 pt-6 text-[10px] uppercase tracking-[0.15em] text-[#0f1115]/40 font-semibold">
          <p>&copy; {new Date().getFullYear()} Verdant Property. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
