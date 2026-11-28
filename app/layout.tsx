import type { Metadata, Viewport } from "next";
import "@fontsource-variable/quicksand";
import "./globals.css";
import { site } from "../lib/site";

const title = `${site.fullName} | Ladies Boutique in Mamburam, Malappuram`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.fullName}` },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.fullName,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  alternates: { canonical: "/" },
  category: "shopping",
  formatDetection: { telephone: true, address: true },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.fullName,
    title,
    description: site.description,
    locale: site.locale,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "VK Padi, Malappuram",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#1F2A44",
  width: "device-width",
  initialScale: 1,
};

const sameAs = [site.social.instagram, site.social.facebook].filter(Boolean);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": `${site.url}/#store`,
      name: site.fullName,
      alternateName: [site.name, site.legalName],
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: `${site.url}/logo.svg`,
      image: `${site.url}/opengraph-image`,
      telephone: site.phones[0].tel,
      contactPoint: site.phones.map((p) => ({
        "@type": "ContactPoint",
        telephone: p.tel,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Malayalam"],
      })),
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Card",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        postalCode: site.address.postalCode,
        addressCountry: site.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.directionsUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: site.hours.open,
          closes: site.hours.close,
        },
      ],
      areaServed: ["VK Padi", "Mamburam", "Kavungal Para", "Tirurangadi", "Chemmad", "Malappuram"],
      knowsAbout: site.categories.map((c) => c.name),
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.fullName,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#store` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/logo.svg" as="image" type="image/svg+xml" />
        <link rel="preconnect" href="https://www.google.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`.loader{display:none}[data-reveal],.hero-in{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
