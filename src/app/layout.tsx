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

const brand = "EVEXIA";
const title = `${brand} | Research Peptides`;
const description =
  "Explore EVEXIA research peptides and laboratory compounds. For research use only. Not for human consumption.";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000")
);

// Set NEXT_PUBLIC_OG_IMAGE to a public path or absolute URL when available.
const image = process.env.NEXT_PUBLIC_OG_IMAGE;
const ogImage = image ? new URL(image, siteUrl).href : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: `%s | ${brand}` },
  description,
  applicationName: brand,
  keywords: [
    brand,
    "EVEXIA research peptides",
    "Research peptides",
    "Laboratory compounds",
    "Peptide research",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: siteUrl.href,
    siteName: brand,
    locale: "en_US",
    type: "website",
    ...(ogImage && { images: [{ url: ogImage, alt: title }] }),
  },
  twitter: {
    card: ogImage ? "summary_large_image" : "summary",
    title,
    description,
    ...(ogImage && { images: [ogImage] }),
  },
};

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
