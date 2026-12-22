import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import { studioConfig } from "@/data/studio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${studioConfig.name} — Architecture & Spatial Interiors`,
  description: studioConfig.subline,
  openGraph: {
    title: `${studioConfig.name} — Architecture & Spatial Interiors`,
    description: studioConfig.subline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#171716] selection:text-[#F1F0EC]">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
