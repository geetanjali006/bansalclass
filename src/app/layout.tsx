import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Bansal Classes Kota | Pioneer of IIT-JEE & NEET Coaching",
  description: "Ideal for Scholars. Bansal Classes Private Limited is Rajasthan Kota's pioneer brand for IIT-JEE, NEET, and Foundation coaching, delivering excellence since 1981.",
  keywords: "Bansal Classes, IIT-JEE coaching, NEET coaching, coaching classes, foundation course, Kota coaching, engineering entrance preparation, medical entrance preparation, VK Bansal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakartaSans.variable} ${playfairDisplay.variable} scroll-smooth`}>
      <body className="font-inter text-[#1F2937] bg-white antialiased">
        {children}
      </body>
    </html>
  );
}
