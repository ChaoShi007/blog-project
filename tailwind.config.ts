import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#111111",
        "surface-elevated": "#1a1a1a",
        border: {
          DEFAULT: "#222222",
          emphasis: "#333333",
        },
        text: {
          primary: "#e5e5e5",
          secondary: "#888888",
          tertiary: "#666666",
        },
        accent: {
          DEFAULT: "#7c7cff",
          hover: "#8a8aff",
          active: "#6e6eee",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "SF Mono", "Consolas", "monospace"],
      },
      borderRadius: {
        card: "12px",
        button: "8px",
        tag: "9999px",
        code: "12px",
      },
      boxShadow: {
        glow: "0 0 20px rgba(124, 124, 255, 0.15)",
        "glow-sm": "0 0 10px rgba(124, 124, 255, 0.1)",
      },
      animation: {
        "skeleton-pulse": "skeleton-pulse 1.5s ease-in-out infinite",
      },
      keyframes: {
        "skeleton-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
