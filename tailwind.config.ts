import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        surfaceAlt: "var(--color-surface-alt)",
        border: "var(--color-border)",
        text: "var(--color-text)",
        textDim: "var(--color-text-dim)",
        textFaint: "var(--color-text-faint)",
        add: "var(--color-add)",
        addDim: "var(--color-add-dim)",
        del: "var(--color-del)",
        delDim: "var(--color-del-dim)",
        gold: "var(--color-gold)",
        goldDim: "var(--color-gold-dim)",
        heading: "var(--color-heading)",
        onGold: "var(--color-on-gold)",
        addSoft: "var(--color-add-soft)",
        goldSoft: "var(--color-gold-soft)",
      },
      fontFamily: {
        mono: ["var(--font-jetbrains-mono)", "monospace"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(216,222,233,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(216,222,233,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "42px 42px",
      },
    },
  },
  plugins: [],
};
export default config;
