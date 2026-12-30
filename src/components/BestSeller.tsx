"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { ArrowUpRight, FlaskConical, ShoppingCart } from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

function formatPrice(value?: number) {
  if (value == null || !Number.isFinite(Number(value))) {
    return null;
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value));
}

function ShowcaseCard({ product }: { product: Product }) {
  const { addItem, hydrated } = useCart();

  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAt ?? product.compareAt;

  const hasPrice = price != null && Number.isFinite(Number(price));

  const hasDiscount =
    hasPrice && compareAt != null && Number(compareAt) > Number(price);

  const productUrl = `/products/${product.slug}`;

  const strength = variant?.label || variant?.strength || variant?.size || null;

  const inStock =
    !!variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) > 0);

  const canAdd =
    hydrated &&
    !!variant &&
    inStock &&
    hasPrice &&
    variant.price != null &&
    Number.isFinite(Number(variant.price));

  // Direct Add to Cart
  const handleAddToCart = () => {
    if (!canAdd || !variant) return;

    addItem(product, variant, 1);
  };

  return (
    <article className="group @container relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-black/[0.085] bg-white p-1.5 shadow-[0_4px_18px_rgba(0,0,0,0.035)] transition-[border-color,box-shadow] duration-500 hover:border-black/20 hover:shadow-[0_12px_35px_rgba(0,0,0,0.09)] sm:rounded-[30px] sm:p-2">
      {/* ==========================================
        PRODUCT IMAGE
    ========================================== */}

      <div className="relative isolate aspect-square overflow-hidden rounded-[19px] bg-[#f5f5f5] sm:rounded-[23px]">
        {/* Silver Studio Background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
            radial-gradient(
              ellipse 80% 75% at 55% 42%,
              #ffffff 0%,
              #fafafa 48%,
              #eeeeee 100%
            )
          `,
          }}
        />

        {/* Product Link */}

        <Link
          href={productUrl}
          aria-label={`View ${product.name}`}
          className="relative block size-full overflow-hidden rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
        >
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 220px, 280px"
              className="object-contain mix-blend-multiply transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.075]"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={46}
                strokeWidth={1.2}
                className="text-primary/30"
                aria-hidden="true"
              />
            </div>
          )}
        </Link>

        {/* ==========================================
          STRENGTH BADGE
      ========================================== */}

        {strength && (
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 inline-flex min-h-7 max-w-[65%] items-center gap-1.5 rounded-full border border-black/[0.065] bg-white/85 px-2.5 py-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.035)] backdrop-blur-md sm:top-3 sm:left-3 sm:min-h-8 sm:px-3">
            {/* Diamond Indicator */}

            <span
              aria-hidden="true"
              className="size-[5px] shrink-0 rotate-45 rounded-[0.5px] bg-primary"
            />

            <span className="truncate font-heading text-[10px] leading-none font-semibold tracking-[0.035em] text-primary uppercase sm:text-[11px]">
              {strength}
            </span>

            {variants.length > 1 && (
              <>
                <span
                  aria-hidden="true"
                  className="h-3 w-px shrink-0 bg-black/15"
                />

                <span className="shrink-0 font-heading text-[10px] leading-none font-semibold text-muted">
                  +{variants.length - 1}
                </span>
              </>
            )}
          </span>
        )}

        {/* ==========================================
          LABORATORY MEASUREMENT DETAILS
      ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 z-10 flex -translate-y-1/2 flex-col items-start gap-[5px] sm:left-4 sm:gap-[6px]"
        >
          {Array.from({ length: 13 }).map((_, index) => (
            <span
              key={index}
              className={`block h-px bg-primary transition-colors duration-500 ${
                index % 4 === 0
                  ? "w-3 opacity-25"
                  : index % 2 === 0
                    ? "w-2 opacity-15"
                    : "w-1 opacity-10"
              }`}
            />
          ))}
        </div>
      </div>

      {/* ==========================================
        GRAPHITE PRODUCT INFORMATION
    ========================================== */}

      <div className="relative isolate mt-1.5 flex min-w-0 flex-1 flex-col overflow-hidden rounded-[19px] bg-primary px-3.5 pt-4 pb-3.5 text-left sm:mt-2 sm:rounded-[23px] sm:px-4 sm:pt-5 sm:pb-4">
        {/* Graphite Surface */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
            linear-gradient(
              135deg,
              #303030 0%,
              #202020 40%,
              #151515 100%
            )
          `,
          }}
        />

        {/* ==========================================
          CATEGORY
      ========================================== */}

        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="h-px w-4 shrink-0 bg-linear-to-r from-secondary to-white/20"
          />

          <span className="truncate font-heading text-[8px] leading-tight font-medium tracking-[0.15em] text-white/65 uppercase sm:text-[9px]">
            {product.category || "Research Peptides"}
          </span>
        </div>

        {/* ==========================================
          PRODUCT TITLE
      ========================================== */}

        <Link
          href={productUrl}
          className="mt-2 block w-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <h3 className="line-clamp-2 font-heading text-[clamp(1rem,8cqw,1.375rem)] leading-[1.25] font-medium tracking-[-0.025em] text-white normal-case transition-colors duration-300 hover:text-secondary">
            {product.name}
          </h3>
        </Link>

        {/* ==========================================
          PRICE & CART
      ========================================== */}

        <div className="mt-auto pt-4 sm:pt-5">
          {/* Silver Divider */}

          <div
            aria-hidden="true"
            className="mb-3 h-px w-full bg-linear-to-r from-white/20 via-white/10 to-transparent sm:mb-4"
          />

          <div className="flex items-center justify-between gap-2">
            {/* Product Pricing */}

            <div className="flex min-w-0 flex-1 flex-col items-start">
              {hasPrice ? (
                <>
                  {/* Compare Price */}

                  {hasDiscount && (
                    <span className="mb-1 font-sans text-[11px] leading-none font-normal text-white/55 line-through tabular-nums sm:text-xs">
                      {formatPrice(compareAt)}
                    </span>
                  )}

                  {/* Current Price */}

                  <span className="font-heading text-[clamp(1rem,8.5cqw,1.5rem)] leading-tight font-semibold tracking-[-0.035em] text-white tabular-nums">
                    {formatPrice(price)}
                  </span>
                </>
              ) : (
                <span className="font-heading text-xs font-medium text-white/80 sm:text-sm">
                  View Pricing
                </span>
              )}

              {/* Stock Status */}

              {!inStock && (
                <span className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[10px] font-medium text-red-300 sm:text-[11px]">
                  <span className="size-1.5 rounded-full bg-red-300" />
                  Out of Stock
                </span>
              )}
            </div>

            {/* ==========================================
              SILVER CART BUTTON
          ========================================== */}

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAdd}
              aria-label={
                !inStock
                  ? `${product.name} is out of stock`
                  : !canAdd
                    ? `${product.name} is unavailable`
                    : `Add ${product.name}${
                        strength ? ` ${strength}` : ""
                      } to cart`
              }
              title={
                !inStock
                  ? "Out of Stock"
                  : !canAdd
                    ? "Unavailable"
                    : "Add to Cart"
              }
              className="group/cart relative isolate inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-white/50 bg-linear-to-br from-white via-[#eeeeee] to-[#bcbcbc] px-3 text-primary shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_4px_12px_rgba(0,0,0,0.18)] transition-all duration-300 enabled:hover:shadow-[0_5px_18px_rgba(255,255,255,0.16)] enabled:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40 @[250px]:px-4 sm:h-12 sm:min-w-12"
            >
              {/* White Hover Surface */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-white opacity-0 transition-opacity duration-500 group-enabled/cart:group-hover/cart:opacity-100"
              />

              {/* Button Label */}

              <span className="hidden font-heading text-[11px] leading-none font-semibold tracking-[-0.01em] whitespace-nowrap @[250px]:inline">
                Add to Cart
              </span>

              {/* Cart Icon */}

              <ShoppingCart
                strokeWidth={1.7}
                aria-hidden="true"
                className="size-[18px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-enabled/cart:group-hover/cart:-translate-y-0.5 motion-safe:group-enabled/cart:group-hover/cart:-rotate-6 sm:size-5"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function BestSeller({
  currentProduct = null,
  title = "Related",
  highlight = "Compounds.",
  description = "Discover more compounds for your research.",
}: {
  currentProduct?: Product | null;
  title?: string;
  highlight?: string;
  description?: string;
}) {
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
  }, [currentProduct?.slug, currentProduct?.category]);

  if (!sortedProducts.length) return null;

  return (
    <section
      id="bestsellers"
      aria-labelledby="bestsellers-title"
      className="relative w-full overflow-hidden bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <h2
            id="bestsellers-title"
            data-aos="fade-up"
            data-aos-delay="75"
            className="section-heading text-primary"
          >
            {title}{" "}
            <span className="bg-linear-to-r from-secondary-dark via-secondary to-secondary-dark bg-clip-text text-transparent">
              {highlight}
            </span>
          </h2>
        </header>

        {/* Product Marquee */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="relative overflow-hidden"
        >
          <Marquee
            direction="left"
            speed={28}
            pauseOnHover
            pauseOnClick
            autoFill
            gradient={false}
            className="related-product-marquee"
          >
            {sortedProducts.map((product) => (
              <div
                key={product.id ?? product.slug}
                className="h-full w-[215px] shrink-0 px-1.5 sm:w-[255px] sm:px-2 lg:w-[280px] lg:px-2.5"
              >
                <ShowcaseCard product={product} />
              </div>
            ))}
          </Marquee>

          {/* Left Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-linear-to-r from-white to-transparent sm:w-12"
          />

          {/* Right Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-linear-to-l from-white to-transparent sm:w-12"
          />
        </div>
      </div>
    </section>
  );
}
