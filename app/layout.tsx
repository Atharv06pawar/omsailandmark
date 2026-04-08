import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Om Sai Landmark | Premium NA Plots",
  description:
    "Premium NA plots with clear titles, ready infrastructure, and end-to-end legal support from Om Sai Landmark."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${cormorant.variable} bg-white font-sans text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
