import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#F4CE14", // Little Lemon Yellow
          hover: "#E8C008",
        },
        secondary: {
          DEFAULT: "#495E57", // Little Lemon Green
          hover: "#3B4D47",
        },
        accent: {
          DEFAULT: "#EE9972", // Accent orange
          light: "#FBDABB",
        },
        dark: "#333333",
        light: "#EDEFEE",
      },
      fontFamily: {
        serif: ["var(--font-markazi)", "serif"],
        sans: ["var(--font-karla)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
