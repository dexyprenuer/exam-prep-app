import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FDFBF7",
          100: "#F8F5F0",
          200: "#F0EAE0",
          300: "#E5DDD1",
          400: "#D4C9B8",
        },
        warm: {
          400: "#C4956A",
          500: "#B07D52",
          600: "#8F6340",
        },
        ink: {
          900: "#1C1917",
          700: "#44403C",
          500: "#78716C",
          300: "#A8A29E",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(100, 80, 60, 0.08), 0 2px 8px rgba(100, 80, 60, 0.04)",
        "glass-hover": "0 16px 48px rgba(100, 80, 60, 0.12), 0 4px 16px rgba(100, 80, 60, 0.06)",
        "glass-inset": "inset 0 1px 0 rgba(255, 255, 255, 0.6)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
