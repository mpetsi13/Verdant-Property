"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ConciergeDrawer from "@/components/concierge/ConciergeDrawer";
import { useShortlist } from "@/context/ShortlistContext";

const leftLinks = [
  { href: "/properties", label: "Buy" },
  { href: "/properties?mode=rent", label: "Rent" },
];

const CURRENCIES = [
  { value: "GBP", label: "GBP £" },
  { value: "EUR", label: "EUR €" },
  { value: "USD", label: "USD $" },
];

const LANGUAGES = [
  { value: "EN", label: "EN" },
  { value: "FR", label: "FR" },
  { value: "DE", label: "DE" },
];

function NavCapsule({
  children,
  scrolled,
}: {
  children: React.ReactNode;
  scrolled: boolean;
}) {
  if (scrolled) {
    return <>{children}</>;
  }
  return (
    <div className="border border-white/5 bg-white/10 px-4 py-2 backdrop-blur-md">
      {children}
    </div>
  );
}

const linkClass = (scrolled: boolean, mobile = false) =>
  `whitespace-nowrap text-[10px] uppercase tracking-[0.2em] transition-colors ${
    scrolled || mobile
      ? "text-[#0f1115] hover:text-[#0f1115]/80 font-medium"
      : "text-white/90 hover:text-white font-medium"
  }`;

const utilitySelectClass = (scrolled: boolean) =>
  `cursor-pointer bg-transparent text-[10px] tracking-[0.15em] uppercase outline-none font-medium ${
    scrolled
      ? "text-[#0f1115] hover:text-[#0f1115]/80"
      : "text-white/90 hover:text-white"
  }`;

export default function Header() {
  const pathname = usePathname();
  const isPropertiesPage = pathname === "/properties";
  
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [currency, setCurrency] = useState("GBP");
  const [language, setLanguage] = useState("EN");
  const { count } = useShortlist();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function openConcierge() {
    setMenuOpen(false);
    setConciergeOpen(true);
  }

  return (
    <>
      <header
        className={
          isPropertiesPage
            ? "sticky top-0 bg-[#faf9f6]/90 backdrop-blur-md z-50 border-b border-black/5"
            : `fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || menuOpen
                  ? "border-b border-slate-200/80 bg-[#fdfdfc]/95 backdrop-blur-sm"
                  : "bg-transparent"
              }`
        }
      >
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
          <div className="hidden w-full grid-cols-3 items-center justify-between lg:grid">
            <div className="justify-self-start">
              <NavCapsule scrolled={scrolled || isPropertiesPage}>
                <nav className="flex items-center gap-3 xl:gap-5">
                  {leftLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={linkClass(scrolled || isPropertiesPage)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className={utilitySelectClass(scrolled || isPropertiesPage)}
                    aria-label="Currency"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className={utilitySelectClass(scrolled || isPropertiesPage)}
                    aria-label="Language"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                </nav>
              </NavCapsule>
            </div>

            <Link
              href="/"
              className={`justify-self-center whitespace-nowrap font-serif text-lg uppercase tracking-[0.25em] transition-colors xl:text-xl ${
                scrolled || isPropertiesPage ? "text-[#0f1115]" : "text-white"
              }`}
            >
              Verdant Property
            </Link>

            <div className="justify-self-end">
              <NavCapsule scrolled={scrolled || isPropertiesPage}>
                <div className="flex items-center gap-3 xl:gap-5">
                  <Link href="/my-home" className={linkClass(scrolled || isPropertiesPage)}>
                    My Home
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConciergeOpen(true)}
                    className={`whitespace-nowrap text-[10px] uppercase tracking-[0.2em] transition-colors font-medium ${
                      scrolled || isPropertiesPage
                        ? "text-[#0f1115] hover:text-[#0f1115]/80"
                        : "text-white hover:text-white/80"
                    }`}
                  >
                    AI Concierge
                  </button>
                  <Link href="#signin" className={linkClass(scrolled || isPropertiesPage)}>
                    Sign In
                  </Link>
                </div>
              </NavCapsule>
            </div>
          </div>

          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`flex h-10 w-10 items-center justify-center transition-colors ${
                scrolled || menuOpen || isPropertiesPage ? "text-slate-900" : "text-white"
              }`}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <>
                    <path d="M4 8h16M4 16h16" />
                  </>
                )}
              </svg>
            </button>

            <Link
              href="/"
              className={`text-center font-serif text-sm uppercase tracking-[0.2em] transition-colors sm:text-base ${
                scrolled || menuOpen || isPropertiesPage ? "text-[#0f1115]" : "text-white"
              }`}
            >
              Verdant Property
            </Link>

            <Link
              href="/my-home"
              className={`relative flex h-10 w-10 items-center justify-center transition-colors ${
                scrolled || menuOpen || isPropertiesPage ? "text-[#0f1115]" : "text-white"
              }`}
              aria-label={`Shortlist (${count} items)`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span className="absolute right-0 top-1 flex h-4 min-w-4 items-center justify-center bg-slate-900 px-1 text-[9px] font-medium text-white">
                {count}
              </span>
            </Link>
          </div>
        </div>

        <div
          className={`overflow-hidden border-t border-slate-200/80 bg-[#fdfdfc]/95 backdrop-blur-sm transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-6 py-4">
            {leftLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-slate-600 transition-colors hover:text-[#0f1115]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/my-home"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-slate-600 transition-colors hover:text-[#0f1115]"
            >
              My Home
            </Link>
            <div className="flex gap-4 py-3">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-[10px] tracking-wider text-slate-600 outline-none uppercase font-medium"
                aria-label="Currency"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-[10px] tracking-wider text-slate-600 outline-none uppercase font-medium"
                aria-label="Language"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.value} value={l.value}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={openConcierge}
              className="py-3 text-left text-[10px] uppercase tracking-[0.2em] font-medium text-slate-900 transition-colors hover:text-slate-600"
            >
              AI Concierge
            </button>
            <Link
              href="#signin"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-slate-600 transition-colors hover:text-[#0f1115]"
            >
              Sign In
            </Link>
            <Link
              href="/my-home"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-slate-900 transition-colors hover:text-[#0f1115]"
            >
              Shortlist ({count})
            </Link>
          </nav>
        </div>
      </header>

      <ConciergeDrawer
        isOpen={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
      />
    </>
  );
}
