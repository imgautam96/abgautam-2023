"use client";

import "./globals.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import type { Metadata } from "next";
import { useEffect, useState } from "react";
import { useCustomPointer } from "@/hooks/useCustomPointer";

export const metadata: Metadata = {
  title: "Abhishek Gautam",
  description: "Abhishek's Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrollHeight, setScrollHeight] = useState(0);

  const scrollTop = () => {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0;
  };

  useEffect(() => {
    if (typeof window !== undefined) {
      window.addEventListener("scroll", () => {
        setScrollHeight(window.scrollY);
      });
    }

    return () => {
      removeEventListener("scroll", () => {});
    };
  }, []);

  useCustomPointer();

  const isScrollTopVisible = scrollHeight > 700;

  return (
    <html
      lang="en"
      className="transition-all"
      style={{ scrollBehavior: "smooth" }}
    >
      <head>
        <title>Abhishek Gautam</title>
      </head>
      <body className="font-secondary bg-bgLight ">
        <Header />
        {children}
        {isScrollTopVisible && (
          <button
            onClick={scrollTop}
            className="p-4 z-50 bg-bgLight fixed bottom-12 right-16 rounded-defaultBorderRadius shadow-defaultBoxShadow transition border-2 border-[transparent] hover:border-brandPrimary cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="12"
              viewBox="0 0 10 12"
              fill="none"
              className="rotate-180"
            >
              <path
                d="M5 0.666504V11.3332M5 11.3332L9 7.33317M5 11.3332L1 7.33317"
                stroke="#B65340"
                stroke-width="1.3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        )}
        <Footer />
        {/* <div className="cursor"></div> */}
        {/* <div className="cursor2"></div> */}
      </body>
    </html>
  );
}
