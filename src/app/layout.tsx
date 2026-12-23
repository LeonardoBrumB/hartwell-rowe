import type { Metadata, Viewport } from "next";
import { Allura, Newsreader, Public_Sans } from "next/font/google";
import Motion from "@/components/Motion";
import "./globals.css";

const display = Newsreader({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"] });
const text = Public_Sans({ subsets: ["latin"], variable: "--font-text" });
const sign = Allura({ subsets: ["latin"], weight: "400", variable: "--font-sign" });

const title = "Hartwell & Rowe | Plain-language legal advice";
const description = "A concept law firm website: plain-language practice areas and a simple way to book a first consultation, for family, estate, property, work and small business matters.";
export const metadata: Metadata = { metadataBase: new URL("https://hartwell-rowe-iota.vercel.app"), title, description, openGraph: { title, description, type: "website" } };
export const viewport: Viewport = { themeColor: "#13233a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${sign.variable}`}>
      <body>
        {children}
        <Motion />
      </body>
    </html>
  );
}
