import type { Config } from "tailwindcss";

/**
 * MIDNIGHT NAVY & WARM AMBER × LUXURY EDITORIAL Design System
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        heading: ["var(--font-dm-serif)", "Georgia", "serif"],
        mono: ["var(--font-dm-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        navy: {
          midnight: "#0B1320",
          secondary: "#101B2D",
          card: "#152238",
          elevated: "#1C2C47",
          border: "#243550",
          hover: "#9F6B1E",
        },
        accent: {
          primary: "#E5B869",
          secondary: "#F2D29B",
          hover: "#9F6B1E",
        },
        ink: {
          primary: "#F4F6F9",
          secondary: "#A8B5C8",
          muted: "#7B8BA3",
        },
        surface: {
          dark: "#0B1320",
          darkSecondary: "#101B2D",
          darkCard: "#152238",
          darkElevated: "#1C2C47",
          light: "#F6F7F9",
          lightCard: "#FFFFFF",
        },
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(135deg, #0B1320, #152238)",
        "accent-gradient": "linear-gradient(135deg, #E5B869, #F2D29B)",
        "hero-radial":
          "radial-gradient(ellipse at 75% 20%, rgba(229, 184, 105, 0.12), transparent 45%)",
      },
      boxShadow: {
        "editorial-sm": "0 4px 20px -4px rgba(4, 9, 18, 0.42)",
        "editorial-md": "0 14px 36px -10px rgba(4, 9, 18, 0.62)",
        "editorial-light": "0 10px 30px -10px rgba(11, 19, 32, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
