import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SocialRail from "./layouts/social-rail";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "AQUEN Fluid Technologies LLP | Water & Wastewater Treatment",
  description: "Water and wastewater treatment plants, components and fabrication solutions from AQUEN Fluid Technologies LLP.",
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
      <body className="min-h-full flex flex-col">
        {children}
        <SocialRail />
      </body>
    </html>
  );
}
