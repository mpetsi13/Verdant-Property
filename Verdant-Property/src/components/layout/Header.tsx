"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ConciergeDrawer from "@/components/concierge/ConciergeDrawer";

const leftLinks = [
  { href: "/?mode=buy#properties", label: "Buy" },
  { href: "/?mode=rent#properties", label: "Rent" },
];

const rightLinks = [{ href: "#about", label: "About" }];

const linkClass = (scrolled: boolean, mobile = false) =>
  `text-xs uppercase tracking-[0.2em] transition-colors ${
    scrolled || mobile
      ? "text-slate-600 hover:text-slate-900"
      : "text-white/85 hover:text-white"
  }`;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);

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
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-slate-200/80 bg-[#fdfdfc]/95 backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8">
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

            <Link
              href="/"
              className={`justify-self-center font-serif text-lg uppercase tracking-[0.25em] transition-colors xl:text-xl ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              Verdant Property
            </Link>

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
            </div>
          </div>

          {/* Mobile masthead */}
          <div className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`flex h-10 w-10 items-center justify-center transition-colors ${
                scrolled || menuOpen ? "text-slate-900" : "text-white"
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
                scrolled || menuOpen ? "text-slate-900" : "text-white"
              }`}
            >
              Verdant Property
            </Link>

            <div aria-hidden="true" />
          </div>
        </div>

        {/* Mobile menu panel */}
        <div
          className={`overflow-hidden border-t border-slate-200/80 bg-[#fdfdfc]/95 backdrop-blur-sm transition-all duration-300 lg:hidden ${
            menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-6 py-4">
            {[...leftLinks, ...rightLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-xs uppercase tracking-[0.2em] text-slate-600 transition-colors hover:text-slate-900"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={openConcierge}
              className="py-3 text-left text-xs uppercase tracking-[0.2em] text-slate-900 transition-colors hover:text-slate-600"
            >
              AI Concierge
            </button>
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
