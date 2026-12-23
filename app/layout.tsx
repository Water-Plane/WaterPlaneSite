import type { Metadata } from "next";
import { Abril_Fatface, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import { GoogleAnalytics } from '@next/third-parties/google';
import { cn } from "@/lib/utils";
import ImageProtection from "@/components/utils/ImageProtection";

// Fat Didone capitals and a sturdy serif, matching WATER and PLANE in the logo
const fat = Abril_Fatface({ subsets: ["latin"], weight: "400", variable: "--font-fat" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  metadataBase: new URL('https://waterplane.in'),
  title: {
    default: 'WaterPlane | IT Services and Software Development',
    template: '%s | WaterPlane',
  },
  description: "IT services company in Lucknow, India. We build websites, web apps, AI tools and automation for businesses.",
  keywords: ["WaterPlane", "IT services Lucknow", "Web development", "AI automation", "Software development"],
  openGraph: {
    title: 'WaterPlane | IT Services and Software Development',
    description: "IT services company in Lucknow, India. We build websites, web apps, AI tools and automation for businesses.",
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
    <html lang="en">
      <body className={cn(fat.variable, serif.variable, "antialiased")}>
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
