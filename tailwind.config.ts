import type { Config } from "tailwindcss";

const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: "#ff6b00",
        accentDark: "#e45f00",
        ink: "#222222",
        surface: "#f5f5f5"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 22px 60px rgba(255, 107, 0, 0.16)"
      }
    }
  },
  plugins: []
} satisfies Config;

export default config;
