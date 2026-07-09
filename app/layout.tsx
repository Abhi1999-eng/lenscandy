import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import LegacyScripts from "../components/LegacyScripts";

import "./assets/css/bootstrap.min.css";
import "./assets/css/main.css";
import "./assets/css/fontawesome-all.min.css";
import "./assets/css/swiper-bundle.min.css";
import "./assets/css/magnific-popup.css";
import "./catalog.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lenskandy | Eyewear for every day",
  description: "Shop prescription-ready eyeglasses, sunglasses and computer glasses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}
      <LegacyScripts />
      </body>
      
    </html>
  );
}
