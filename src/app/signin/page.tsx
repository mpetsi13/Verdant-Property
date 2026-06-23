"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useTranslations } from "@/context/LocaleContext";

const ACCESS_MAIL =
  "mailto:enquiries@verdantproperty.co.uk?subject=Verdant%20Property%20access%20request";

export default function SignInPage() {
  const { t } = useTranslations();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(t("signin.comingSoon"));
  }

  return (
    <section className="flex min-h-[calc(100dvh-5rem)] items-center justify-center bg-alabaster px-6 py-20">
      <div className="w-full max-w-md">
        <div className="rounded-md border border-charcoal/10 bg-white/80 p-10 shadow-[0_24px_64px_rgba(15,17,21,0.08)] backdrop-blur-sm">
          <Link
            href="/"
            className="mb-10 block text-center font-serif text-lg uppercase tracking-[0.25em] text-charcoal transition-colors hover:text-gold"
          >
            Verdant Property
          </Link>

          <h1 className="text-center font-serif text-2xl font-light text-charcoal">
            {t("signin.title")}
          </h1>
          <p className="mt-3 text-center text-sm font-light text-charcoal/60">
            {t("signin.subtitle")}
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <label
                htmlFor="signin-email"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50"
              >
                {t("signin.email")}
              </label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-charcoal/15 bg-white px-4 py-3.5 text-sm text-charcoal placeholder-charcoal/30 outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/15"
                autoComplete="email"
              />
            </div>

            <div>
              <label
                htmlFor="signin-password"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal/50"
              >
                {t("signin.password")}
              </label>
              <input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-charcoal/15 bg-white px-4 py-3.5 text-sm text-charcoal placeholder-charcoal/30 outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/15"
                autoComplete="current-password"
              />
            </div>

            {notice ? (
              <p className="text-center text-xs font-light text-charcoal/60">{notice}</p>
            ) : null}

            <button
              type="submit"
              className="mt-2 w-full bg-charcoal px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white transition-colors hover:bg-gold hover:text-charcoal"
            >
              {t("signin.submit")}
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-light text-charcoal/50">
            {t("signin.newTo")}{" "}
            <a
              href={ACCESS_MAIL}
              className="text-charcoal underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold"
            >
              {t("signin.requestAccess")}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
