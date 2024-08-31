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
      brandPrimary: "#B65340",
      brandSecondary1: "#123DEC",
      brandSecondary2: "#123DEC",
      // BACKGROUND
      bgLight: "#F3EBE5",
      bgBlack: "#2C2C2C",
      bgPureWhite: "#F3EBE5",
      bgDark: "#2C2C2C",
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
      textBlack: "#2C2C2C",
      textGrey: "#808080",
      textWhite: "#F3EBE5",
      // UI
      UI1: "#F4F4F4",
      UI2: "#E0E0E0",
      UIBlack:"#282828"
    },
    fontSize: {
      // HEADING
      headingLarge: [
        "6rem",
        {
          fontWeight: 400,
          lineHeight: '6rem',
          letterSpacing: "0rem",
        },
      ],
      headingMedium: [
        "2rem",
        {
          fontWeight: 400,
          lineHeight: "3.75rem",
          letterSpacing: "0rem",
        },
      ],
      headingSmall: [
        "0.875rem",
        {
          fontWeight: 600,
          lineHeight: "0.875rem",
          letterSpacing: "0rem",
        },
      ],

      subHeading: [
        "1.125rem",
        {
          fontWeight: 400,
          lineHeight: "2rem",
          letterSpacing: "0rem",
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
        "1.5rem",
        {
          fontWeight: 400,
          lineHeight: "2.25rem",
        },
      ],
      body3: [
        "0.75rem",
        {
          fontWeight: 400,
          lineHeight: "1.3125rem",
        },
      ],

      // CAPTION
      caption: [
        "0.875rem",
        {
          fontWeight: 600,
          lineHeight: "1.125rem",
        },
      ],
      captionSmall: [
        "0.75rem",
        {
          fontWeight: 600,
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
      primary:'DM Serif Display, sans-serif',
      secondary:'JetBrains Mono, sans-serif',
      // IBM: "IBM Plex Mono, sans-serif",
      // rajdhani: "Rajdhani, sans-serif",
    },
    boxShadow: {
      defaultBoxShadow: "-8px 14px 24px 8px rgba(0, 0, 0, 0.06)",
      bottomShadowBox:'0px 0px 16px 8px rgba(0, 0, 0, 0.07)'
    },
    borderRadius:{
      defaultBorderRadius: "24px"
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
        carousel: {
          "0%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-1000px)" },
          "50%": { transform: "translateX(-2000px)" },
          "75%": { transform: "translateX(-3000px)" },
          "100%": { transform: "translateX(0)" },
        },
        expand: {
          "0%": {transform: 'translateY(0)'},
          "50%": {transform: 'translateY(5px)'},
          "100%": {transform: 'translateY(0)'},

        }
        // zoom: {
        //   "0%": { transform: "scale(1.1)" },
        //   "100%": { transform: "scale(1)" },
        // },
      },

      animation: {
        expand: 'expand 1s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
export default config;
