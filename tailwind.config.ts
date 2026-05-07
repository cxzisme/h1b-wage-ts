import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#0b1020",
          surface: "#111827",
          elevated: "#1a2236",
        },
        border: {
          DEFAULT: "#1f2937",
          strong: "#334155",
        },
        text: {
          primary: "#e5e7eb",
          muted: "#9ca3af",
        },
        accent: {
          DEFAULT: "#10b981",
        },
        wage: {
          l1: "#ef4444",
          l2: "#f59e0b",
          l3: "#3b82f6",
          l4: "#10b981",
          none: "#374151",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
