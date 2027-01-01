import { notFound } from "next/navigation";
import { products } from "@/data/products";
import ProductDetails from "@/components/ProductDetails";
import type { Metadata, ResolvingMetadata } from "next";

export function generateStaticParams() {
  return products
    .filter((product) => product.active !== false)
    .map((product) => ({
      slug: product.slug,
    }));
}

export async function generateMetadata(
  {
    params,
  }: {
    params: Promise<{ slug: string }>;
  },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug && item.active !== false
  );

  // Product Not Found
  if (!product) {
    return {
      title: "Product Not Found",
      description:
        "This product is currently unavailable. Explore our research peptide collection.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  // Inherit Global Metadata
  const inherited = await parent;

  const brand = inherited.applicationName || "";
  const productUrl = `/products/${product.slug}`;

  // Dynamic SEO Content
  const title = `${product.name} Research Peptide`;

  const description =
    product.description?.trim() ||
    `Explore ${product.name} from ${brand}. View available strengths, product specifications, and laboratory testing documentation. For research use only.`;

  const socialTitle = brand ? `${title} | ${brand}` : title;

  const images = product.image
    ? [
        {
          url: product.image,
          alt: socialTitle,
        },
      ]
    : inherited.openGraph?.images || [];

  return {
    // SEO
    title,
    description,

    // Canonical URL
    alternates: {
      canonical: productUrl,
    },

    // Search Engine Indexing
    robots: {
      index: true,
      follow: true,
    },

    // Open Graph — Facebook, WhatsApp, LinkedIn
    openGraph: {
      title: socialTitle,
      description,
      url: productUrl,
      siteName: brand,
      locale: "en_US",
      type: "website",
      images,
    },

    // Twitter / X
    twitter: {
      card: images.length ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find(
    (item) => item.slug === slug && item.active !== false
  );

  if (!product) notFound();

  return <ProductDetails product={product} />;
}
