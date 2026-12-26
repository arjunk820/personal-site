import type { Config } from "tailwindcss";

const config: Config = {
  // Keep hover styles from sticking after a tap on touch screens.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Near-black base with a slight cool cast so the amber accent reads warm.
        ink: {
          DEFAULT: "#08080A",
          soft: "#0E0E12",
          raised: "#141419",
        },
        line: {
          DEFAULT: "#23232B",
          soft: "#1A1A20",
        },
        fg: {
          DEFAULT: "#EDEDF0",
          muted: "#A3A3AE",
          // Dimmest text step: still clears WCAG AA (4.5:1) on every ink surface.
          faint: "#82828E",
        },
        // Amber-phosphor accent — a nod to the old warm palette, legible on black.
        signal: {
          DEFAULT: "#FFB84D",
          soft: "#FFD9A3",
          dim: "#7A5620",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 45%": { opacity: "1" },
          "50%, 95%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
        blink: "blink 1.2s steps(1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
