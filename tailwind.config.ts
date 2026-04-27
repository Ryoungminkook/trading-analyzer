import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f172a",
        card: "#111827",
        muted: "#94a3b8",
        bull: "#22c55e",
        bear: "#ef4444",
        warn: "#f59e0b",
        accent: "#38bdf8"
      }
    }
  },
  plugins: []
};

export default config;
