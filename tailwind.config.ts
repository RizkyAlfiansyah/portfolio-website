import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      colors: {
        base: {
          light: "#f0ede8",
          dark: "#141311"
        },
        card: {
          light: "#faf8f5",
          dark: "#1c1a17"
        },
        ink: {
          light: "#1a1a1a",
          dark: "#f0ede8"
        },
        muted: {
          light: "#57534e",
          dark: "#a8a29e"
        },
        line: {
          light: "#1a1a1a",
          dark: "#3a3733"
        },
        accent: {
          light: "#e06d2d",
          dark: "#e06d2d"
        }
      },
      boxShadow: {
        stamp: "4px 4px 0 var(--stamp)",
        "stamp-sm": "2px 2px 0 var(--stamp)",
        "stamp-accent": "4px 4px 0 #e06d2d"
      }
    }
  },
  plugins: []
};

export default config;
