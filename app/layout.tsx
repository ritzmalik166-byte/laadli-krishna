import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif_Devanagari } from "next/font/google";
import Intro from "@/components/Intro";
import Motion from "@/components/Motion";
import FeatherField from "@/components/FeatherField";
import SoundToggle from "@/components/SoundToggle";
import "./globals.css";

/*
  Typography
  ─ Cormorant Garamond  cinematic display serif, with its italic for accents
  ─ Manrope             body, labels, buttons
  ─ Noto Serif Devanagari  chants and devotional lines
*/
const display = Cormorant_Garamond({ subsets: ["latin"], style: ["normal", "italic"], weight: ["300", "400", "500", "600"], variable: "--font-display", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const deva = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600"], variable: "--font-deva", display: "swap" });

export const metadata: Metadata = {
  title: "Laadli Group — Premium Residences in Vrindavan, Mathura",
  description: "Building sanctuaries in the land of Shri Krishna, where contemporary craftsmanship meets timeless devotion. Every Laadli home is crafted with reverence for what Vrindavan means.",
  openGraph: { title: "Laadli Group — Where dreams come home", images: ["/img/Laadli-Krishna-Website-Images-Home-Page-1920-1080px.jpg"] },
};

export const viewport: Viewport = { themeColor: "#061c21" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${deva.variable}`}>
      <body>
        <Intro />
        {children}
        <FeatherField />
        <SoundToggle />
        <div className="film-grain" aria-hidden />
        <div className="vignette" aria-hidden />
        <Motion />
      </body>
    </html>
  );
}
