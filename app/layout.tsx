import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from '@next/third-parties/google';
import { SITE_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import Preloader from "@/components/site/preloader/Preloader";
import { INTRO_FLAG } from "@/components/site/preloader/flag";
import ImageProtection from "@/components/utils/ImageProtection";

// Serif headings echo PLANE in the logo; a plain sans carries the text
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'WaterPlane', template: '%s | WaterPlane' },
  description: "Software, marketing and content for businesses worldwide, from Lucknow, India.",
  // Codes from Google Search Console and Bing Webmaster Tools, set in the hosting settings
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(sans.variable, serif.variable, "antialiased")}>
        <script dangerouslySetInnerHTML={{ __html: INTRO_FLAG }} />
        <Preloader />
        <ImageProtection />
        <NavBar />
        <main className="frame">{children}</main>
        <Footer />
        <GoogleAnalytics gaId="G-R0B3PXBFTT" />
      </body>
    </html>
  );
}
