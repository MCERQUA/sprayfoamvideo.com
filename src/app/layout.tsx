import type { Metadata } from "next";
import { headingFont, bodyFont } from "@/lib/fonts";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { StickyCTA } from "@/components/sections/StickyCTA";
import "./globals.css";

const SITE_URL = "https://sprayfoamvideo.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SprayFoamVideo — Spray Foam Application, Training & Before/After Videos",
    template: "%s | SprayFoamVideo",
  },
  description:
    "A Contractors Choice Agency video resource for the spray foam industry — application demos, before/after transformations, homeowner education, and installer training footage.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "SprayFoamVideo",
    title: "SprayFoamVideo — Spray Foam Application, Training & Before/After Videos",
    description:
      "Real spray foam video content — application demos, before/after, homeowner education, and installer training.",
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "SprayFoamVideo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SprayFoamVideo — Spray Foam Video Content Hub",
    description:
      "Application demos, before/after, homeowner education, and installer training videos.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SprayFoamVideo",
  url: SITE_URL,
  description:
    "A Contractors Choice Agency resource showcasing spray foam application, training, and before/after video content for homeowners and contractors.",
  parentOrganization: {
    "@type": "Organization",
    name: "Contractors Choice Agency",
    url: "https://contractorschoiceagency.com",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-844-967-5247",
    email: "josh@contractorschoiceagency.com",
    contactType: "customer service",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "12220 E Riggs Rd",
    addressLocality: "Chandler",
    addressRegion: "AZ",
    postalCode: "85249",
    addressCountry: "US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="antialiased bg-background text-foreground">
        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
          <StickyCTA />
        </SmoothScroll>
      </body>
    </html>
  );
}
