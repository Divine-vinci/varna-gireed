/**
 * Varna Health — Tailwind Config (Warm Apothecary)
 *
 * Drop in as `tailwind.config.ts` in the new Next.js project.
 * Pairs with `app/globals.css` (templates/globals.css).
 */
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Canvas & surface
        canvas: "#FAF7F2",          // warm parchment
        surface: "#FFFFFF",          // card bg
        muted: "#FDF4E6",            // hero / soft saffron section
        border: "#EAE5DC",           // 1px borders

        // Text
        ink: {
          DEFAULT: "#1A1A1A",
          secondary: "#787774",
          tertiary: "#A8A29E",
        },

        // CTAs
        cta: {
          DEFAULT: "#A85816",        // deep amber (matches bottle cap)
          hover: "#8B4513",
        },
        whatsapp: {
          DEFAULT: "#25D366",        // brand-locked
          dark: "#075E54",           // wa chat header
          chat: "#ECE5DD",           // wa chat bg
        },

        // Pastel accents
        mint: {
          bg: "#E8F5E9",
          ink: "#2E7D32",            // NAFDAC, trust, guarantee
        },
        coral: {
          bg: "#FFEBE6",
          ink: "#C62828",            // urgency (gentle)
        },
        honey: {
          bg: "#FFF8E1",
          ink: "#F57C00",            // stars, popular ribbon
        },
        sky: {
          bg: "#E3F2FD",
          ink: "#1565C0",
        },
      },

      fontFamily: {
        // Editorial serif — softer + clinical for health vertical
        serif: ["Newsreader", "Georgia", "ui-serif", "serif"],
        sans: ["Geist", "SF Pro Display", "-apple-system", "sans-serif"],
        mono: ["Geist Mono", "SF Mono", "JetBrains Mono", "monospace"],
      },

      fontSize: {
        "hero-mobile": ["38px", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "hero-desktop": ["64px", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "head-mobile": ["26px", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "head-desktop": ["44px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "body": ["16px", { lineHeight: "1.65" }],
        "body-lg": ["17px", { lineHeight: "1.65" }],
        "micro": ["13px", { lineHeight: "1.5" }],
        "tag": ["11px", { lineHeight: "1", letterSpacing: "0.06em" }],
      },

      spacing: {
        "section": "96px",
        "section-lg": "128px",
      },

      borderRadius: {
        "card": "8px",
        "card-lg": "12px",
      },

      boxShadow: {
        "lift": "0 2px 8px rgba(0, 0, 0, 0.04)",
        "lift-md": "0 4px 16px rgba(0, 0, 0, 0.05)",
        "sticky": "0 -2px 8px rgba(0, 0, 0, 0.04)",
      },

      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        "fade": "600ms",
        "hover": "200ms",
      },
      animation: {
        "fade-up": "fade-up 600ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },

      maxWidth: {
        "content": "1100px",
        "prose": "640px",
      },
    },
  },
  plugins: [],
};

export default config;
