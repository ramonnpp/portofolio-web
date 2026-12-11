import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#034694",
          "blue-hover": "#023573",
          orange: "#FF8000",
          "orange-hover": "#E67300",
        },
        surface: {
          light: "#FAFAFA",
          dark: "#090B10",
        },
        card: {
          light: "#FFFFFF",
          dark: "#10141C",
        },
        line: {
          light: "#E4E4E7",
          dark: "#1F232C",
        },
        ink: {
          primary: "#111827",
          muted: "#52525B",
          "dark-primary": "#F4F4F5",
          "dark-muted": "#A1A1AA",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
