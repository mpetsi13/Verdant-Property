"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ConciergeDrawer from "@/components/concierge/ConciergeDrawer";
import { useLanguage } from "@/context/LanguageContext";
import { useShortlist } from "@/context/ShortlistContext";
import type { LanguageCode } from "@/lib/translations";

const leftLinks = [
  { href: "/buy", label: "Buy" },
  { href: "/rent", label: "Rent" },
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
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="border border-[#0f1115]/10 bg-black/[0.02] px-4 py-2 rounded-sm">
      {children}
    </div>
  );
}

const linkClass =
  "whitespace-nowrap text-[10px] uppercase tracking-[0.2em] transition-colors text-[#0f1115] hover:text-[#9C8466] font-medium";

const utilitySelectClass =
  "cursor-pointer bg-transparent text-[10px] tracking-[0.15em] uppercase outline-none font-medium text-[#0f1115] hover:text-[#9C8466]";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [currency, setCurrency] = useState("GBP");
  const { language, setLanguage } = useLanguage();
  const { count } = useShortlist();

  function handleLanguageSelect(code: LanguageCode) {
    setLanguage(code);
  }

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
        className="sticky top-0 bg-[#F4F2EE]/95 backdrop-blur-md z-50 border-b border-[#0f1115]/10"
      >
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
<<<<<<< HEAD
          <div className="hidden w-full grid-cols-3 items-center justify-between lg:grid">
            <div className="justify-self-start">
              <NavCapsule>
                <nav className="flex items-center gap-3 xl:gap-5">
                  {leftLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={linkClass}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className={utilitySelectClass}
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
                    onChange={(e) =>
                      handleLanguageSelect(e.target.value as LanguageCode)
                    }
                    className={utilitySelectClass}
                    aria-label="Language"
                  >
                    {LANGUAGES.map((l) => (
                      <option
                        key={l.value}
                        value={l.value}
                        onClick={() => handleLanguageSelect(l.value as LanguageCode)}
                      >
                        {l.label}
                      </option>
                    ))}
                  </select>
                </nav>
              </NavCapsule>
            </div>
=======
          {/* Desktop masthead */}
          <div className="hidden items-center lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <nav
              className={`flex items-center gap-6 justify-self-start px-4 py-2 rounded-none transition-all duration-300 ${
                scrolled
                  ? "bg-slate-900/5 border border-slate-900/5"
                  : "bg-white/10 backdrop-blur-md border border-white/5"
              }`}
            >
              {leftLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={linkClass(scrolled)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
>>>>>>> 063a14cf3a0615c0d4a2ad3f344db7884cf826dc

            <Link
              href="/"
              className="justify-self-center whitespace-nowrap font-serif text-lg uppercase tracking-[0.25em] transition-colors xl:text-xl text-[#0f1115] hover:text-[#9C8466]"
            >
              Verdant Property
            </Link>

<<<<<<< HEAD
            <div className="justify-self-end">
              <NavCapsule>
                <div className="flex items-center gap-3 xl:gap-5">
                  <Link href="/my-home" className={linkClass}>
                    My Home
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConciergeOpen(true)}
                    className="whitespace-nowrap text-[10px] uppercase tracking-[0.2em] transition-colors font-medium text-[#0f1115] hover:text-[#9C8466]"
                  >
                    TALK TO CHARLES
                  </button>
                  <Link href="/signin" className={linkClass}>
                    Sign In
                  </Link>
                </div>
              </NavCapsule>
=======
            <div
              className={`flex items-center gap-6 justify-self-end px-4 py-2 rounded-none transition-all duration-300 ${
                scrolled
                  ? "bg-slate-900/5 border border-slate-900/5"
                  : "bg-white/10 backdrop-blur-md border border-white/5"
              }`}
            >
              {rightLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={linkClass(scrolled)}
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className={linkClass(scrolled)}
              >
                AI Concierge
              </button>
>>>>>>> 063a14cf3a0615c0d4a2ad3f344db7884cf826dc
            </div>
          </div>

          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center transition-colors text-[#0f1115] hover:text-[#9C8466]"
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
              className="text-center font-serif text-sm uppercase tracking-[0.2em] transition-colors sm:text-base text-[#0f1115] hover:text-[#9C8466]"
            >
              Verdant Property
            </Link>

            <Link
              href="/my-home"
              className="relative flex h-10 w-10 items-center justify-center transition-colors text-[#0f1115] hover:text-[#9C8466]"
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
              <span className="absolute right-0 top-1 flex h-4 min-w-4 items-center justify-center bg-[#0f1115] px-1 text-[9px] font-medium text-white">
                {count}
              </span>
            </Link>
          </div>
        </div>

        <div
          className={`overflow-hidden border-t border-[#0f1115]/10 bg-[#F4F2EE] transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-6 py-4">
            {leftLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-[#0f1115]/70 transition-colors hover:text-[#0f1115]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/my-home"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-[#0f1115]/70 transition-colors hover:text-[#0f1115]"
            >
              My Home
            </Link>
            <div className="flex gap-4 py-3">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-[10px] tracking-wider text-[#0f1115]/70 outline-none uppercase font-medium"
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
                onChange={(e) =>
                  handleLanguageSelect(e.target.value as LanguageCode)
                }
                className="bg-transparent text-[10px] tracking-wider text-[#0f1115]/70 outline-none uppercase font-medium"
                aria-label="Language"
              >
                {LANGUAGES.map((l) => (
                  <option
                    key={l.value}
                    value={l.value}
                    onClick={() => handleLanguageSelect(l.value as LanguageCode)}
                  >
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={openConcierge}
              className="py-3 text-left text-[10px] uppercase tracking-[0.2em] font-medium text-[#0f1115]/70 transition-colors hover:text-[#0f1115]"
            >
              TALK TO CHARLES
            </button>
            <Link
              href="/signin"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-[#0f1115]/70 transition-colors hover:text-[#0f1115]"
            >
              Sign In
            </Link>
            <Link
              href="/my-home"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[10px] uppercase tracking-[0.2em] font-medium text-[#0f1115] transition-colors hover:text-[#9C8466]"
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
