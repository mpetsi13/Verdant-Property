import type { Config } from "tailwindcss";

/**
 * Verdant Property — Luxury theme configuration.
 * Tailwind v4 reads design tokens from globals.css @theme;
 * this file serves as a typed reference and future migration anchor.
 */
const config: Config = {
  theme: {
    extend: {
      colors: {
        charcoal: "#0f172a",
        "slate-deep": "#1e293b",
        ivory: "#fafaf9",
        gold: "#b8956a",
        "gold-muted": "#d4c4a8",
        stone: "#78716c",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
};

export default config;
