import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/config/site";
import { serviceCategories } from "@/content/services";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap", weight: ["500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = `${site.name} — Sites, sistemas e IA para o seu negócio`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.instagram.url }],
  keywords: ["Raul Ramos", "criação de sites", "site profissional", "landing page", "e-commerce", "sistema web", "agente de IA", "chatbot", "automação de atendimento", "WhatsApp"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: site.locale, url: site.url, siteName: site.name, title, description: site.description },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0F12",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** Dados estruturados: quem é e o catálogo de serviços (sem preços). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: `+${site.whatsapp.number}`,
  email: site.email.address,
  sameAs: [site.instagram.url],
  areaServed: "BR",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços",
    itemListElement: serviceCategories.map((c) => ({
      "@type": "OfferCatalog",
      name: c.name,
      itemListElement: c.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.description } })),
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
