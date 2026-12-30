"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import {
  ArrowUpRight,
  ArrowRight,
  FlaskConical,
  ShoppingBag,
  Pause,
  Play,
} from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

/* ==========================================
   PRICE FORMATTER
========================================== */

function formatPrice(value?: number) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

/* ==========================================
   PRODUCT SHOWCASE CARD
========================================== */

function ShowcaseCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();

  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;

  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasDiscount =
    price != null && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  const image = variant?.image || product.image;

  const canAdd = Boolean(
    variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) > 0) &&
    variant.price != null &&
    Number.isFinite(Number(variant.price))
  );

  const handleAddToCart = () => {
    if (!variant || !canAdd) return;

    addItem(product, variant, 1);
    openCart();
  };

  return (
    <article className="group relative isolate flex h-full w-[205px] shrink-0 flex-col overflow-hidden rounded-[24px] border border-white/35 bg-[#ededed] p-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:shadow-[0_20px_45px_rgba(0,0,0,0.25)] motion-safe:hover:-translate-y-1 sm:w-[255px] sm:rounded-[28px] sm:p-2.5 lg:w-[290px]">
      {/* ==========================================
          SILVER STUDIO BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(
              ellipse 85% 70% at 48% 38%,
              #ffffff 0%,
              #f7f7f7 45%,
              transparent 90%
            ),
            linear-gradient(
              145deg,
              #e9e9e9 0%,
              #f4f4f4 45%,
              #dedede 100%
            )
          `,
        }}
      />

      {/* ==========================================
          PRODUCT IMAGE AREA
      ========================================== */}

      <div className="relative isolate aspect-[1/1.08] w-full">
        {/* Product Image */}
        <Link
          href={productUrl}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 block rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary"
        >
          {image ? (
            <Image
              src={image}
              alt={`${product.name} ${strength ?? ""}`}
              fill
              sizes="(max-width: 640px) 205px, (max-width: 1024px) 255px, 290px"
              className="pointer-events-none scale-[1.12] object-cover mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.19] motion-safe:group-hover:-rotate-[5deg]"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={50}
                strokeWidth={1.2}
                className="text-primary/25"
                aria-hidden="true"
              />
            </div>
          )}
        </Link>

        {/* ==========================================
            STRENGTH CAPSULE
        ========================================== */}

        {strength && (
          <div className="pointer-events-none absolute top-1.5 left-1.5 z-10 sm:top-2 sm:left-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.055] bg-white/80 px-2.5 py-2 font-heading text-[10px] leading-none font-semibold tracking-[0.035em] text-primary uppercase shadow-[0_2px_8px_rgba(0,0,0,0.025)] backdrop-blur-md sm:px-3 sm:text-[11px]">
              {strength}
            </span>
          </div>
        )}

        {/* ==========================================
            PRODUCT DETAILS BUTTON
        ========================================== */}

        <Link
          href={productUrl}
          aria-label={`View details of ${product.name}`}
          title="View Product"
          className="group/view absolute top-1 right-1 z-20 grid size-9 place-items-center rounded-full border border-black/[0.065] bg-white/85 text-primary shadow-[0_2px_8px_rgba(0,0,0,0.03)] backdrop-blur-md transition-all duration-500 hover:border-primary hover:bg-primary hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:top-1.5 sm:right-1.5 sm:size-11"
        >
          <ArrowUpRight
            strokeWidth={1.6}
            aria-hidden="true"
            className="size-[19px] transition-transform duration-500 motion-safe:group-hover/view:rotate-45 sm:size-[22px]"
          />
        </Link>
      </div>

      {/* ==========================================
          FLOATING PRODUCT INFORMATION
      ========================================== */}

      <div className="relative z-10 mt-auto flex items-center justify-between gap-2 rounded-[17px] border border-white/95 bg-white/95 p-3 shadow-[0_4px_18px_rgba(0,0,0,0.045)] backdrop-blur-xl transition-all duration-500 group-hover:bg-white group-hover:shadow-[0_6px_22px_rgba(0,0,0,0.08)] sm:rounded-[21px] sm:p-4">
        {/* Product Details */}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          {/* Product Name */}
          <Link
            href={productUrl}
            className="w-fit max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <h3 className="line-clamp-2 font-heading text-[15px] leading-tight font-semibold tracking-[-0.035em] text-primary normal-case transition-colors duration-300 hover:text-muted sm:text-[18px] lg:text-[19px]">
              {product.name}
            </h3>
          </Link>

          {/* Product Price */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {formatPrice(price) ? (
              <>
                <span className="font-heading text-[15px] leading-tight font-medium tracking-[-0.025em] text-primary tabular-nums sm:text-[17px]">
                  {formatPrice(price)}
                </span>

                {hasDiscount && (
                  <span className="font-sans text-[10px] font-normal text-muted line-through tabular-nums sm:text-xs">
                    {formatPrice(compareAt)}
                  </span>
                )}
              </>
            ) : (
              <span className="font-sans text-xs font-medium text-muted">
                View Pricing
              </span>
            )}
          </div>
        </div>

        {/* ==========================================
            LIQUID CART BUTTON
        ========================================== */}

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!canAdd}
          aria-label={
            canAdd
              ? `Add ${product.name} to cart`
              : `${product.name} is unavailable`
          }
          title={canAdd ? "Add to Cart" : "Unavailable"}
          className="btn-primary group/cart size-11! shrink-0 rounded-full! p-0! shadow-none! disabled:cursor-not-allowed disabled:opacity-40 sm:size-[50px]!"
        >
          <ShoppingBag
            strokeWidth={1.7}
            aria-hidden="true"
            className="size-[19px]! transition-transform duration-500 motion-safe:group-hover/cart:scale-110 sm:size-[21px]!"
          />
        </button>
      </div>
    </article>
  );
}

/* ==========================================
   PRODUCT SHOWCASE SLIDER
========================================== */

export default function CardSlider({
  currentProduct = null,
}: {
  currentProduct?: Product | null;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);

  /* Reduced Motion Preference */

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreference = () => {
      setReducedMotion(media.matches);
    };

    updatePreference();

    media.addEventListener("change", updatePreference);

    return () => {
      media.removeEventListener("change", updatePreference);
    };
  }, []);

  /* Filter Products */

  const sortedProducts = useMemo(() => {
    const displayProducts = products.filter(
      (product) =>
        product.active !== false &&
        product.slug !== currentProduct?.slug &&
        product.slug !== "cjc-1295-no-dac-ipamorelin"
    );

    return currentProduct
      ? [...displayProducts].sort((a, b) => {
          const aMatch = a.category === currentProduct.category ? 1 : 0;

          const bMatch = b.category === currentProduct.category ? 1 : 0;

          return bMatch - aMatch;
        })
      : displayProducts;
  }, [currentProduct]);

  if (!sortedProducts.length) return null;

  return (
    <section
      id="research-favorites"
      aria-labelledby="research-favorites-title"
      className="research-showcase relative isolate overflow-hidden bg-primary-dark py-12 sm:py-16 lg:py-20"
    >
      {/* ==========================================
          GRAPHITE BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(
              ellipse 70% 100% at 50% 50%,
              #292929 0%,
              transparent 90%
            ),
            linear-gradient(
              120deg,
              #0c0c0c 0%,
              #171717 50%,
              #0c0c0c 100%
            )
          `,
        }}
      />

      {/* Background EVEXIA Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none"
      >
        <span className="block font-heading text-[24vw] leading-none font-medium tracking-[-0.06em] whitespace-nowrap text-white/[0.025]">
          EVEXIA
        </span>
      </div>

      {/* ==========================================
          SECTION HEADER
      ========================================== */}

      <div className="relative mx-auto mb-6 max-w-7xl px-5 sm:mb-8 sm:px-6 lg:mb-10 lg:px-8">
        {/* Section Header */}
        <header
          data-aos="fade-up"
          className="relative mx-auto mb-8 max-w-3xl px-4 text-center lg:mb-10"
        >
          {/* Heading */}
          <h2
            id="research-favorites-title"
            className="section-heading text-white!"
          >
            {currentProduct ? "You May Also Like" : "Research Essentials"}
          </h2>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed text-white/80 sm:text-base md:text-xl">
            {currentProduct
              ? "Explore more from the EVEXIA collection."
              : "Verified purity. Precision testing. Uncompromising quality."}
          </p>
        </header>
      </div>

      {/* ==========================================
          FULL-WIDTH PRODUCT MARQUEE
      ========================================== */}

      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="showcase-mask relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {reducedMotion ? (
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 py-3 sm:gap-5 sm:px-8">
            {sortedProducts.map((product) => (
              <div
                key={product.id ?? product.slug}
                className="flex shrink-0 snap-start"
              >
                <ShowcaseCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <Marquee
            speed={28}
            direction="left"
            pauseOnHover
            pauseOnClick
            autoFill
            gradient={false}
            play={!paused}
            className="product-showcase-marquee"
          >
            {sortedProducts.map((product) => (
              <div
                key={product.id ?? product.slug}
                className="flex self-stretch px-1.5 py-3 sm:px-2.5 lg:px-3"
              >
                <ShowcaseCard product={product} />
              </div>
            ))}
          </Marquee>
        )}
      </div>

      {/* ==========================================
          MARQUEE STYLES
      ========================================== */}

      <style jsx global>{`
        #research-favorites .showcase-mask {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );

          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
        }

        #research-favorites .rfm-marquee,
        #research-favorites .rfm-initial-child-container,
        #research-favorites .rfm-child {
          display: flex;
          align-items: stretch;
        }

        #research-favorites
          .product-showcase-marquee:focus-within
          .rfm-marquee {
          animation-play-state: paused !important;
        }

        @media (max-width: 640px) {
          #research-favorites .showcase-mask {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 3%,
              black 97%,
              transparent 100%
            );

            mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 3%,
              black 97%,
              transparent 100%
            );
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #research-favorites .showcase-mask {
            -webkit-mask-image: none;
            mask-image: none;
          }

          #research-favorites article {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
