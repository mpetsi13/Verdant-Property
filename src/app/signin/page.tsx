"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <section className="flex min-h-[calc(100dvh-5rem)] items-center justify-center bg-[#F4F2EE] px-6 py-20">
      <div className="w-full max-w-md">
        <div className="rounded-md border border-[#0f1115]/10 bg-white/80 p-10 shadow-[0_24px_64px_rgba(15,17,21,0.08)] backdrop-blur-sm">
          <Link
            href="/"
            className="mb-10 block text-center font-serif text-lg uppercase tracking-[0.25em] text-[#0f1115] transition-colors hover:text-[#9C8466]"
          >
            Verdant Property
          </Link>

          <h1 className="text-center font-serif text-2xl font-light text-[#0f1115]">
            Sign In
          </h1>
          <p className="mt-3 text-center text-sm font-light text-[#0f1115]/60">
            Access your curated property portfolio
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-5">
            <div>
              <label
                htmlFor="signin-email"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0f1115]/50"
              >
                Email Address
              </label>
              <input
                id="signin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-[#0f1115]/15 bg-white px-4 py-3.5 text-sm text-[#0f1115] placeholder-[#0f1115]/30 outline-none transition-colors focus:border-[#9C8466] focus:ring-2 focus:ring-[#9C8466]/15"
                autoComplete="email"
              />
            </div>

            <div>
              <label
                htmlFor="signin-password"
                className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0f1115]/50"
              >
                Password
              </label>
              <input
                id="signin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full border border-[#0f1115]/15 bg-white px-4 py-3.5 text-sm text-[#0f1115] placeholder-[#0f1115]/30 outline-none transition-colors focus:border-[#9C8466] focus:ring-2 focus:ring-[#9C8466]/15"
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full bg-[#0f1115] px-6 py-3.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#9C8466]"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-light text-[#0f1115]/50">
            New to Verdant?{" "}
            <Link
              href="#contact"
              className="text-[#0f1115] underline decoration-[#9C8466]/40 underline-offset-4 transition-colors hover:text-[#9C8466]"
            >
              Request access
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
