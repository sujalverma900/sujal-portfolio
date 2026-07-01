import type { Metadata } from "next";
import { Archivo_Black, Bangers, Pirata_One, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { meta } from "@/lib/content";

const display = Archivo_Black({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const hero = Bangers({
  variable: "--font-hero",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const gothic = Pirata_One({
  variable: "--font-gothic",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const ui = Space_Grotesk({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const mono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${hero.variable} ${gothic.variable} ${ui.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
