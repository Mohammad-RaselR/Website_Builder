import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#081933",
          deep: "#040F20",
          mid: "#0F274A",
          border: "#1A3256",
        },
        crimson: {
          DEFAULT: "#B91C22",
          dark: "#92141A",
        },
        steel: {
          DEFAULT: "#0C8AC4",
          soft: "#EBF6FB",
        },
        stone: {
          DEFAULT: "#F4F6F8",
          warm: "#FAFBFD",
          line: "#DCE2EA",
        },
        ink: {
          DEFAULT: "#0F172A",
          muted: "#475569",
          subtle: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-arabic)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-arabic)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;

