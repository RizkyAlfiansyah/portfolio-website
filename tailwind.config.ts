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
        card: { light: "var(--card)" },
        ink: { light: "var(--on-accent)", dark: "#F1F1F4" },
        muted: { light: "var(--muted)", dark: "var(--muted)" },
        line: { light: "var(--line)", dark: "var(--line)" },
        accent: { light: "var(--accent)" }
      },
      boxShadow: {
        stamp: "var(--shadow-sm)"
      }
    }
  },
  plugins: []
};

export default config;
