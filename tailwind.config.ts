import type { Config } from "tailwindcss";

// Island Freeze "Wave" brand palette. Source: Brand Profile Guide v1.0 (Dropbox).
const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#0B2A4A",
        deep: "#1B66B8",
        blue: "#2490E4",
        lagoon: "#25ABCF",
        mint: "#54CDBF",
        gold: "#FFC27A",
        orange: "#FF8356",
        coral: "#F65384",
        foam: "#F3F9FD",
      },
      fontFamily: { sans: ["var(--font-jost)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};

export default config;
