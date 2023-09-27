import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      xs: "320px",
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
    },
    colors: {
      // BRAND
      brandPrimary: "#57705C",
      brandSecondary1: "#A0C0A8",
      brandSecondary2: "#BDD1C2",
      // BACKGROUND
      bgGrey1: "#EDEDED",
      bgGrey2: "#E3E3E3",
      bgLight: "#F4F4F4",
      bgBlack: "#272727",
      bgPureWhite: "#FFFFFF",
      // CASE STUDIES
      caseStudiesMergDefault: "#273E8C",
      caseStudiesMergLight: "#EAEBEF",
      caseStudiesSportsDapp: "#6B5FCD",
      caseStudiesWorsksheetsDefault: "#FF3A50",
      caseStudiesWorsksheetsLight: "#F5EBEC",
      // SUPPORT
      supportBlue: "#2B9DE8",
      supportGreen: "#1BB55C",
      supportOrange: "#E9B12F",
      supportRed: "#FF3A50",
      // TEXT
      textBlack: "#272727",
      textGrey: "#CCCCCC",
      textWhite: "#FFFFFF",
      // UI
      UI1: "#F4F4F4",
      UI2: "#E0E0E0",
    },
    fontSize: {
      // HEADING
      heading1: [
        "3rem",
        {
          fontWeight: 400,
          lineHeight: "3.5rem",
        },
      ],
      heading2: [
        "2.5rem",
        {
          fontWeight: 400,
          lineHeight: "3.5rem",
        },
      ],
      heading3: [
        "2rem",
        {
          fontWeight: 400,
          lineHeight: "2.5rem",
        },
      ],
      heading4: [
        "1.5rem",
        {
          fontWeight: 400,
          lineHeight: "1.5rem",
        },
      ],
      // BODY
      body1: [
        "1.125rem",
        {
          fontWeight: 300,
          lineHeight: "2.25rem",
        },
      ],
      body2: [
        "0.875rem",
        {
          fontWeight: 300,
          lineHeight: "1.75rem",
        },
      ],
      // BUTTON
      button: [
        "0.875rem",
        {
          fontWeight: 400,
          lineHeight: "1.75rem",
        },
      ],
      // CAPTION
      caption: [
        "0.75rem",
        {
          fontWeight: 300,
          lineHeight: "normal",
        },
      ],
      // DECORATIVE
      decorative1: [
        "5rem",
        {
          fontWeight: 400,
          lineHeight: "5rem",
        },
      ],
      decorative2: [
        "3.5rem",
        {
          fontWeight: 700,
          lineHeight: "3.5rem",
        },
      ],
      decorative3: [
        "3.5rem",
        {
          fontWeight: 400,
          lineHeight: "3.5rem",
        },
      ],
      decorative4: [
        "3rem",
        {
          fontWeight: 700,
          lineHeight: "4.5rem",
        },
      ],
      decorative5: [
        "3rem",
        {
          fontWeight: 600,
          lineHeight: "3.5rem",
        },
      ],
      decorative6: [
        "2rem",
        {
          fontWeight: 400,
          lineHeight: "3.5rem",
        },
      ],
      decorative7: [
        "2rem",
        {
          fontWeight: 300,
          lineHeight: "normal",
        },
      ],
      decorative8: [
        "1.5rem",
        {
          fontWeight: 400,
          lineHeight: "2.25rem",
        },
      ],
      decorative9: [
        "1rem",
        {
          fontWeight: 400,
          lineHeight: "1.5rem",
        },
      ],
    },
    fontFamily: {
      crimsonText: "Crimson Text, sans-serif",
      robotoMono: "Roboto Mono, sans-serif",
    },
    boxShadow: {
      defaultBoxShadow: "0px 4px 30px 0px rgba(0, 0, 0, 0.24)",
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
