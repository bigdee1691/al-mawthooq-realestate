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
        // Primary
        gold: {
          50: "#FBF7ED",
          100: "#F5EDD6",
          200: "#E8D5A8",
          300: "#DBBD7A",
          400: "#C9A961",
          500: "#C9A961", // Main gold
          600: "#A8893D",
          700: "#8B7232",
          800: "#6E5A27",
          900: "#51421D",
        },
        dark: {
          DEFAULT: "#1A1A1A",
          50: "#F5F5F0",
          100: "#E8E8E3",
          200: "#D1D1CC",
          300: "#9A9A95",
          400: "#6B6B66",
          500: "#4A4A45",
          600: "#2D2D2D",
          700: "#1A1A1A",
          800: "#111111",
          900: "#0A0A0A",
        },
        offwhite: "#FAFAF7",
        champagne: "#F5EDD6",
        whatsapp: "#25D366",
        success: "#2D8A4E",
        error: "#D94F4F",
        info: "#4A7FB5",
        warning: "#E6A817",
      },
      fontFamily: {
        arabic: ['"Cairo"', "sans-serif"],
        english: ['"Inter"', "sans-serif"],
        display: ['"Cairo"', "sans-serif"],
      },
      fontSize: {
        "display-xl": ["3.5rem", { lineHeight: "1.2", fontWeight: "800" }],
        display: ["3rem", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-1": ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "heading-2": ["2rem", { lineHeight: "1.3", fontWeight: "700" }],
        "heading-3": ["1.5rem", { lineHeight: "1.3", fontWeight: "600" }],
        "heading-4": ["1.25rem", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["1.125rem", { lineHeight: "1.6" }],
        body: ["1rem", { lineHeight: "1.6" }],
        "body-sm": ["0.875rem", { lineHeight: "1.5" }],
        caption: ["0.75rem", { lineHeight: "1.4" }],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
      },
      borderRadius: {
        DEFAULT: "8px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(0,0,0,0.05)",
        DEFAULT: "0 4px 12px rgba(0,0,0,0.08)",
        md: "0 4px 12px rgba(0,0,0,0.08)",
        lg: "0 8px 24px rgba(0,0,0,0.10)",
        xl: "0 16px 48px rgba(0,0,0,0.12)",
        gold: "0 4px 16px rgba(201,169,97,0.20)",
        inner: "inset 0 2px 4px rgba(0,0,0,0.05)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "count-up": "countUp 2s ease-out",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
