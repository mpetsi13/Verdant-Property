export const theme = {
  colors: {
    alabaster: "#fdfdfc",
    charcoal: "#0f172a",
    slateDeep: "#1e293b",
    slate900: "#0f172a",
    slate600: "#475569",
    ivory: "#fafaf9",
    white: "#ffffff",
    gold: "#b8956a",
    goldMuted: "#d4c4a8",
    stone: "#78716c",
  },
  fonts: {
    sans: "var(--font-inter)",
    serif: "var(--font-playfair)",
  },
} as const;

export type ThemeColors = keyof typeof theme.colors;
