import "./globals.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Abhishek Gautam",
  description: "Abhishek's Portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-robotoMono bg-bgLight">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
