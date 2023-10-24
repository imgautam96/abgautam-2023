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
      textGrey: "#A6A6A6",
      textWhite: "#FFFFFF",
      // UI
      UI1: "#F4F4F4",
      UI2: "#E0E0E0",
    },
    fontSize: {
      // HEADING
      headingLarge: [
        "2.5rem",
        {
          fontWeight: 300,
          lineHeight: "2.5rem",
          letterSpacing: "-0.075rem",
        },
      ],
      headingMedium: [
        "2rem",
        {
          fontWeight: 300,
          lineHeight: "3rem",
          letterSpacing: "-0.06rem",
        },
      ],

      subHeading: [
        "1.125rem",
        {
          fontWeight: 400,
          lineHeight: "2rem",
        },
      ],
      // BODY
      body1: [
        "1.125rem",
        {
          fontWeight: 400,
          lineHeight: "1.5rem",
        },
      ],
      body2: [
        "1.125rem",
        {
          fontWeight: 400,
          lineHeight: "1.6875rem",
        },
      ],
      body3: [
        "0.875rem",
        {
          fontWeight: 400,
          lineHeight: "1.3125rem",
        },
      ],

      // CAPTION
      caption: [
        "0.875rem",
        {
          fontWeight: 400,
          lineHeight: "1.125rem",
        },
      ],
      captionSmall: [
        "0.75rem",
        {
          fontWeight: 400,
          lineHeight: "1",
        },
      ],
      navButton: [
        "0.75rem",
        {
          fontWeight: 400,
          lineHeight: "1rem",
        },
      ],
    },
    fontFamily: {
      IBM: "IBM Plex Mono, sans-serif",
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
      keyframes: {
        typeWriter: {
          "0%": { width: "0", visibility: "hidden" },
          "100%": { width: "100%", visibility: "visible" },
        },
        // zoom: {
        //   "0%": { transform: "scale(1.1)" },
        //   "100%": { transform: "scale(1)" },
        // },
      },
    },
  },
  plugins: [],
};
export default config;
