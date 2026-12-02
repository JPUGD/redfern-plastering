import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { GrainOverlay } from "@/components/grain-overlay";
import { FloatingCall } from "@/components/floating-call";
import { MotionProvider } from "@/components/motion-provider";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Redfern Plastering Solutions | Brisbane Plasterer",
    template: "%s | Redfern Plastering",
  },
  alternates: { canonical: "/" },
  description: site.seoDescription,
  keywords: [
    "plasterer Brisbane",
    "plaster repairs Brisbane",
    "gyprock repairs Brisbane",
    "plastering Brisbane",
    "ceiling repairs Brisbane",
    "plaster patching",
    "plasterboard installation Brisbane",
    "renovation plastering",
  ],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    title: "Redfern Plastering Solutions | Brisbane Plasterer",
    description: site.seoDescription,
    url: site.url,
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Redfern Plastering",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: site.description,
  telephone: "+61 425 743 992",
  url: site.url,
  sameAs: [site.googleProfile],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.state,
    postalCode: site.postalCode,
    addressCountry: site.country,
  },
  areaServed: [
    { "@type": "City", name: "Brisbane" },
    { "@type": "City", name: "Logan" },
    { "@type": "City", name: "Ipswich" },
    { "@type": "City", name: "Redlands" },
  ],
  knowsAbout: [
    "plaster repairs",
    "patching",
    "plasterboard installation",
    "ceiling repairs",
    "renovations",
    "commercial plastering",
  ],
  identifier: {
    "@type": "PropertyValue",
    name: "ABN",
    value: site.abn,
  },
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: "QBCC Licence",
    identifier: site.qbccLicenceNo,
    credentialCategory: site.qbccLicenceClass,
    recognizedBy: {
      "@type": "Organization",
      name: "Queensland Building and Construction Commission",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

  return (
    <html lang="en-AU" className={`${archivo.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Header />
          <ScrollProgress />
          <GrainOverlay />
          <FloatingCall />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}