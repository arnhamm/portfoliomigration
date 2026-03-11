import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0b10",
        foreground: "#f9fafb",
        accent: "#f97316" // can be tuned
      }
    }
  },
  plugins: []
};

export default config;

