import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "accent-gold": "#fad017e0",
        "accent-emerald": "#00c48c",
        "accent-diamond": "#45caff",
        "metallic-black": "#0c0c0c",
      },
      fontFamily: {
        display: ["Cinzel", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
