import type { Metadata, Viewport } from "next";
import type React from "react";
import { Fraunces, Inter } from "next/font/google";
import { business, siteUrl } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const title = "Darren Ellaway Roofing | Roofers in Cardiff";
const description =
  "Roof repairs, new roof installations, lead work, fascias and guttering, and single-ply flat roofing for homeowners across Cardiff. Rated 4.9/5 on MyBuilder. Free quotes.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${business.name}`,
  },
  description,
  applicationName: business.name,
  keywords: [
    "roofer Cardiff",
    "roofing Cardiff",
    "roof repairs Cardiff",
    "new roof Cardiff",
    "lead work",
    "fascias and guttering",
    "flat roofing",
    "single-ply membrane",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: business.name,
    title,
    description,
    images: [
      {
        url: "/images/hero-welsh-slate-roofs.jpg",
        width: 2400,
        height: 1584,
        alt: "Slate roofs on Welsh terraced houses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/hero-welsh-slate-roofs.jpg"],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a1017",
  colorScheme: "light",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: business.name,
  legalName: business.legalName,
  url: siteUrl,
  image: `${siteUrl}/images/hero-welsh-slate-roofs.jpg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: business.location,
    addressRegion: business.region,
    addressCountry: "GB",
  },
  areaServed: { "@type": "City", name: business.location },
  sameAs: [business.links.facebook, business.links.myBuilder],
  makesOffer: [
    "New roof installations",
    "Roof repairs",
    "Lead work to chimneys and abutments",
    "PVC fascias and guttering",
    "Single-ply membrane flat roofing",
  ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
