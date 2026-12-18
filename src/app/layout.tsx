import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import {
  COMPANY,
  CONTACTS,
  LOCATION,
  SITE_URL,
} from "@/config/site-data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Mecânica e Autopeças MG | Oficina Linha Pesada & Diesel em Videira - SC",
  description:
    "Mais de 13 anos em Videira - SC mantendo caminhões, ônibus e utilitários na estrada. Caixa de direção testada em máquina, câmbio, suspensão, alongamento de chassis e autopeças.",
  keywords: [
    "Mecânica e Autopeças MG",
    "Mecânica Diesel Videira SC",
    "Oficina Linha Pesada Videira",
    "Autopeças Caminhões Videira",
    "Caixa de Direção Caminhão",
    "Alongamento de Chassis Videira",
    "Câmbio e Suspensão Pesada",
    "Troca de Lona de Freio Videira",
    "Molejo e Feixe de Molas Caminhão",
    "Revisão de Cubo e Rolamento",
    "Rodovia Contorno Sul Videira",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/images/logo-mg.png",
    apple: "/images/logo-mg.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: COMPANY.tradeName,
    title:
      "Mecânica e Autopeças MG | Força e Precisão para Linha Pesada em Videira - SC",
    description:
      "Oficina especializada e comércio de autopeças desde 2013 na Rodovia Contorno Sul, 480 — Videira - SC. Atendimento via WhatsApp (49) 99961-3299.",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1200,
        height: 630,
        alt: "Mecânica e Autopeças MG — Oficina linha pesada e diesel em Videira - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mecânica e Autopeças MG | Linha Pesada & Diesel em Videira - SC",
    description:
      "Oficina mecânica diesel e seção completa de autopeças para caminhões, ônibus e utilitários em Videira - SC desde 2013.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["AutoRepair", "AutoPartsStore", "LocalBusiness"],
  name: COMPANY.tradeName,
  legalName: COMPANY.legalName,
  taxID: COMPANY.cnpj,
  foundingDate: COMPANY.foundingIso,
  description:
    "Oficina mecânica especializada em linha pesada e diesel (caminhões, ônibus e utilitários) e comércio de autopeças novas e usadas em Videira - SC desde 2013.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo-mg.png`,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  telephone: "+55-49-99961-3299",
  email: CONTACTS.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: LOCATION.street,
    addressLocality: LOCATION.city,
    addressRegion: LOCATION.state,
    postalCode: LOCATION.postalCode,
    addressCountry: "BR",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+55-49-99961-3299",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
    {
      "@type": "ContactPoint",
      telephone: "+55-49-3563-1463",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
    {
      "@type": "ContactPoint",
      telephone: "+55-49-3566-4842",
      contactType: "customer service",
      areaServed: "BR",
      availableLanguage: "Portuguese",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "08:00",
      closes: "12:00",
    },
  ],
  paymentAccepted: "Cartão de Crédito, Cartão de Débito, NFC",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Banheiro para clientes",
      value: true,
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços e Autopeças Linha Pesada & Diesel",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Caixa de Direção com Teste em Máquina",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Revisão e Reparo de Câmbio Pesado",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Suspensão e Parte Rodante",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Troca de Lona de Freio, Cubo e Rolamentos",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Molejo, Feixe de Molas e Preventiva Diesel",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Alongamento e Encurtamento de Chassis",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Comércio de Autopeças Novas e Usadas",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mecânica Geral, Funilaria e Pintura",
        },
      },
    ],
  },
  sameAs: [CONTACTS.facebook.url],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="font-sans bg-[#0A0A0B] text-[#0A0A0B] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
