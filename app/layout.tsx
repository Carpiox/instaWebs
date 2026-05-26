import type { Metadata } from "next";
import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display"
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://instawebs.es"),
  title: {
    default: "InstaWebs.es | Páginas web para pymes en 5 días desde 299€",
    template: "%s | InstaWebs.es"
  },
  description:
    "Creamos páginas web profesionales para pymes y negocios locales en España en solo 5 días. Te la enseñamos por WhatsApp antes de pagar. Desde 299€. Sin compromiso.",
  keywords: [
    "diseño web pymes",
    "página web barata España",
    "web en 5 días",
    "agencia web económica",
    "diseño web negocios locales",
    "web profesional sin compromiso",
    "crear web pyme"
  ],
  authors: [{ name: "InstaWebs.es" }],
  openGraph: {
    title: "InstaWebs.es | Tu web en 5 días, desde 299€",
    description:
      "Web profesional para tu negocio en 5 días. Te la enseñamos por WhatsApp antes de pagar. Sin riesgo.",
    url: "https://instawebs.es",
    siteName: "InstaWebs.es",
    locale: "es_ES",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "InstaWebs.es | Tu web en 5 días",
    description: "Web profesional para pymes desde 299€. Sin compromiso."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  },
  alternates: {
    canonical: "https://instawebs.es"
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "InstaWebs.es",
  description: "Agencia de diseño web para pymes y negocios locales en España",
  telephone: "+34631905702",
  url: "https://instawebs.es",
  priceRange: "€€",
  areaServed: { "@type": "Country", name: "España" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Planes de diseño web",
    itemListElement: [
      { "@type": "Offer", name: "Plan Básica", price: "299", priceCurrency: "EUR" },
      { "@type": "Offer", name: "Plan Profesional", price: "499", priceCurrency: "EUR" },
      { "@type": "Offer", name: "Plan Premium", price: "899", priceCurrency: "EUR" }
    ]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${bebasNeue.variable} ${outfit.variable} bg-obsidian font-body text-white antialiased`}>
        <div className="mesh-bg" aria-hidden="true" />
        {children}
        <FloatingWhatsApp />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
