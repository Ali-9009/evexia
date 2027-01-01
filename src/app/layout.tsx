import type { Metadata } from "next";
import { DM_Sans, Montserrat } from "next/font/google";
import type { ReactNode } from "react";

import ButtonHoverEffect from "@/components/ButtonHoverEffect";
import CartShell from "@/components/cart/CartShell";
import FloatingCart from "@/components/FloatingCart";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsletterPopup from "@/components/NewsletterPopup";
import ResearcherGate from "@/components/ResearcherGate";

import "@/styles/globals.css";

// ==========================================
// FONTS
// ==========================================

const heading = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

// ==========================================
// GLOBAL WEBSITE CONFIGURATION
// ==========================================

const brand = "EVEXIA";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://evexia-zeta.vercel.app"
);

const title = `${brand} | Research Peptides & Laboratory Compounds`;

const description = `Explore ${brand} research peptides and laboratory compounds with verified purity, batch testing, and accessible laboratory documentation. For research use only.`;

const ogImage = new URL("/assets-v/og-preview-v3.jpg", siteUrl).href;

// ==========================================
// GLOBAL SEO METADATA
// ==========================================

export const metadata: Metadata = {
  metadataBase: siteUrl,

  applicationName: brand,

  title: {
    default: title,
    template: `%s | ${brand}`,
  },

  description,

  // Brand Information
  authors: [{ name: brand }],
  creator: brand,
  publisher: brand,

  // Search Keywords
  keywords: [
    brand,
    `${brand} Research Peptides`,
    "Research Peptides",
    "Laboratory Compounds",
    "Peptide Research",
    "Laboratory Research Peptides",
    "Peptide Batch Testing",
    "Peptide Certificates of Analysis",
  ],

  // Search Engine Indexing
  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Open Graph — Facebook, WhatsApp, LinkedIn
  openGraph: {
    title,
    description,
    url: siteUrl.href,
    siteName: brand,
    locale: "en_US",
    type: "website",

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${brand} Research Peptides`,
      },
    ],
  },

  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },

  // Browser Detection
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  category: "Science",
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="antialiased">
        <ButtonHoverEffect />

        <ResearcherGate>
          <CartShell>
            <NewsletterPopup />

            <FloatingCart />

            <Header />

            {children}

            <Footer />
          </CartShell>
        </ResearcherGate>
      </body>
    </html>
  );
}
