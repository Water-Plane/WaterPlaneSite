import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from '@next/third-parties/google';
import { cn } from "@/lib/utils";
import Preloader from "@/components/site/preloader/Preloader";
import { INTRO_FLAG } from "@/components/site/preloader/flag";
import ImageProtection from "@/components/utils/ImageProtection";

// Serif headings echo PLANE in the logo; a plain sans carries the text
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL('https://waterplane.in'),
  title: {
    default: 'WaterPlane | IT Services and Software Development',
    template: '%s | WaterPlane',
  },
  description: "IT services company in Lucknow, India. We build websites, apps and AI tools, and handle marketing and content for businesses.",
  keywords: ["WaterPlane", "IT services Lucknow", "Web development", "AI automation", "Software development"],
  openGraph: {
    title: 'WaterPlane | IT Services and Software Development',
    description: "IT services company in Lucknow, India. We build websites, apps and AI tools, and handle marketing and content for businesses.",
    url: 'https://waterplane.in',
    siteName: 'WaterPlane',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "WaterPlane",
              url: "https://waterplane.in",
              logo: "https://waterplane.in/logo.png",
              sameAs: [
                "https://www.linkedin.com/company/waterplane",
                "https://www.instagram.com/waterplane.in"
              ],
            })
          }}
        />
        <GoogleAnalytics gaId="G-R0B3PXBFTT" />
      </body>
    </html>
  );
}
