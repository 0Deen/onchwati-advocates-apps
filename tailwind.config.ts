import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        maroon: { DEFAULT: "#5B1724", rich: "#701F32", deep: "#3B101A" },
        warm: "#FAF9F7",
        soft: "#F3F0EE",
        line: "#E8E2DF",
        ink: "#252222",
        muted: "#6B6563",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "76rem" },
    },
  },
  plugins: [],
} satisfies Config;
