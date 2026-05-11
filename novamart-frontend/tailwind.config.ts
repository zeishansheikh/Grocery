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
        primary: "#6B7A3D",
        "primary-deep": "#556B2F",
        beige: "#EDE6D6",
        cream: "#F7F3EB",
        ivory: "#FFFDF8",
        sand: "#DCCFB3",
        gold: "#C8A96B",
        stone: "#D9D4C7",
        taupe: "#CFC6B4",
        "text-primary": "#1F1F1F",
        "text-secondary": "#666666",
        // Extended colors matching material design setup from HTML
        "surface-bright": "#fff9ed",
        "surface-dim": "#e0d9ca",
        "outline-variant": "#c6c8b8",
        "surface-container": "#f4eddd",
        "surface-container-low": "#faf3e3",
        "surface-container-high": "#efe8d8",
        "surface-container-highest": "#e9e2d2",
      },
      fontFamily: {
        heading: ["var(--font-hanken-grotesk)", "sans-serif"],
        body: ["var(--font-manrope)", "sans-serif"],
      },
      borderRadius: {
        card: "24px",
        button: "16px",
      },
      spacing: {
        "margin-desktop": "64px",
        "margin-mobile": "16px",
        "stack-lg": "48px",
        "stack-md": "24px",
        "stack-sm": "12px",
        "card-pad": "32px",
        "gutter": "24px",
        "container-max": "1440px",
      },
      boxShadow: {
        "level-1": "0px 10px 30px rgba(107, 122, 61, 0.05)",
        "level-2": "0px 20px 50px rgba(31, 31, 31, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
