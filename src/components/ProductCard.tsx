"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Eye,
  FlaskConical,
  LoaderCircle,
  ShoppingBag,
  Plus,
} from "lucide-react";
import { formatCartMoney as formatPrice, useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  onQuickView?: (product: Product) => void;
};

export default function ProductCard(props: ProductCardProps) {
  return <ProductCardBody key={props.product.slug} {...props} />;
}

function ProductCardBody({ product, onQuickView }: ProductCardProps) {
  const { addItem, hydrated } = useCart();
  const variants = product.variants ?? [];
  const [selectedVariant, setSelectedVariant] = useState(() =>
    Math.max(
      0,
      variants.findIndex(
        (item) =>
          item.inStock !== false &&
          (item.stock == null || Number(item.stock) >= 1)
      )
    )
  );
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");

  const variant = variants[selectedVariant];
  const inStock =
    !!variant &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) >= 1);
  const hasPrice =
    variant?.price != null && Number.isFinite(Number(variant.price));
  const canAdd = hydrated && inStock && hasPrice;

  // Keep the selected strength visible even if the first few are unavailable.
  const visibleIndices = variants.map((_, index) => index);
  if (onQuickView && visibleIndices.length > 3) {
    visibleIndices.length = 3;
    if (selectedVariant > 2) visibleIndices[2] = selectedVariant;
  }
  const hiddenCount = variants.length - visibleIndices.length;

  function handleAddToCart() {
    if (!canAdd || adding || !variant) return;
    setAdding(true);
    setError("");
    try {
      const result: unknown = addItem(product, variant, 1);
      if (
        result === false ||
        (result &&
          typeof result === "object" &&
          (("ok" in result && result.ok === false) ||
            ("success" in result && result.success === false)))
      ) {
        setError("Unable to add this strength. Check your cart quantity.");
      }
    } catch {
      setError("Couldn’t add this item. Please try again.");
    } finally {
      setAdding(false);
    }
  }

  return (
    <article className="group @container relative flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-black/[0.09] bg-white p-1.5 text-primary transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-black/20 hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] sm:rounded-[30px] sm:p-2">
      {/* ==========================================
        SCULPTED PRODUCT STUDIO
    ========================================== */}

      <div className="relative isolate aspect-[1/1.08] w-full overflow-hidden rounded-[17px] bg-[#eeeeee] @[250px]:rounded-[23px]">
        {/* Silver Studio Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background: `
            radial-gradient(
              ellipse 85% 70% at 50% 35%,
              #ffffff 0%,
              #f5f5f5 50%,
              transparent 100%
            ),
            linear-gradient(
              145deg,
              #eeeeee 0%,
              #f4f4f4 45%,
              #e2e2e2 100%
            )
          `,
          }}
        />

        {/* ==========================================
          OVERSIZED BRAND TYPOGRAPHY
      ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[43%] z-0 flex -translate-y-1/2 items-center justify-center overflow-hidden select-none"
        >
          <span className="font-heading text-[24cqw] leading-none font-medium tracking-[-0.065em] whitespace-nowrap text-black/[0.045] transition-all duration-700 ease-out motion-safe:group-hover:scale-110 motion-safe:group-hover:tracking-[-0.025em]">
            EVEXIA
          </span>
        </div>

        {/* TOP RIGHT — INVERTED CORNER */}
        {onQuickView && (
          <div className="absolute top-0 right-0 z-20 flex size-[42px] items-start justify-end rounded-bl-[18px] bg-white @[250px]:size-[54px] @[250px]:rounded-bl-[24px]">
            {/* Inverted Left Curve */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-full size-[14px] rounded-tr-full bg-transparent shadow-[5px_-5px_0_5px_white] @[250px]:size-[18px]"
            />

            {/* Inverted Bottom Curve */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full right-0 size-[14px] rounded-tr-full bg-transparent shadow-[5px_-5px_0_5px_white] @[250px]:size-[18px]"
            />

            {/* Quick View */}
            <button
              type="button"
              onClick={() => onQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              title="Quick View"
              className="group/quick relative grid size-[34px] cursor-pointer place-items-center rounded-full border border-black/10 bg-[#f2f2f2] text-primary transition-all duration-500 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary @[250px]:size-[44px]"
            >
              <Eye
                strokeWidth={1.9}
                aria-hidden="true"
                className="size-[17px] transition-transform duration-500 ease-out motion-safe:group-hover/quick:scale-115 @[250px]:size-5"
              />
            </button>
          </div>
        )}

        {/* ==========================================
          PRODUCT IMAGE
      ========================================== */}

        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="absolute inset-0 z-[2] block focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
        >
          {variant?.image || product.image ? (
            <Image
              src={variant?.image || product.image || ""}
              alt={`${product.name}${variant?.label ? ` ${variant.label}` : ""}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              className="pointer-events-none scale-[1.08] object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none motion-safe:group-hover:-translate-y-[3%] motion-safe:group-hover:scale-[1.16] motion-safe:group-hover:-rotate-[4deg]"
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <FlaskConical
                size={48}
                strokeWidth={1.2}
                className="text-primary/25"
                aria-hidden="true"
              />
            </div>
          )}
        </Link>

        {/* ==========================================
          PRECISION MEASUREMENT DETAIL
      ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 z-[3] hidden -translate-y-1/2 flex-col items-start gap-[5px] opacity-40 transition-opacity duration-500 group-hover:opacity-70 @[250px]:flex @[300px]:left-5"
        >
          {Array.from({ length: 13 }, (_, index) => (
            <span
              key={index}
              className={`block h-px bg-primary/60 ${
                index % 6 === 0 ? "w-3" : index % 3 === 0 ? "w-2" : "w-1"
              }`}
            />
          ))}
        </div>

        {/* ==========================================
          BOTTOM LEFT — GLASS STRENGTH LABEL
      ========================================== */}

        {/* PRODUCT STRENGTH & AVAILABILITY */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-10 flex items-center justify-between @[250px]:inset-x-4 @[250px]:bottom-3.5">
          {/* Strength Capsule */}
          {variant?.label && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-linear-to-br from-white via-[#f5f5f5] to-[#eaeaea] px-2.5 py-1.5 shadow-[0_2px_5px_rgba(0,0,0,0.035)] @[250px]:gap-2 @[250px]:px-3.5 @[250px]:py-2">
              <span className="font-heading text-[11px] leading-none font-semibold tracking-[0.025em] whitespace-nowrap text-primary uppercase @[250px]:text-[13px]">
                {variant.label}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ==========================================
        PRODUCT INFORMATION
    ========================================== */}

      <div className="flex min-w-0 flex-1 flex-col px-2 pt-3.5 pb-2 @[230px]:px-3 @[250px]:pt-4 @[250px]:pb-3 @[300px]:px-4">
        {/* Product Name */}
        <Link
          href={`/products/${product.slug}`}
          className="group/title block w-fit max-w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <h3 className="line-clamp-2 font-heading text-[clamp(1rem,7.8cqw,1.55rem)] leading-[1.2] font-medium tracking-[-0.035em] text-primary normal-case transition-colors duration-300 [overflow-wrap:anywhere] group-hover/title:text-muted">
            {product.name}
          </h3>
        </Link>

        {/* ==========================================
          VARIANT SELECTOR
      ========================================== */}

        {variants.length > 1 && (
          <div className="mt-3.5 flex min-w-0 flex-wrap items-center gap-1.5 @[250px]:mt-4 @[250px]:gap-2">
            {visibleIndices.map((index) => {
              const item = variants[index];

              const selected = selectedVariant === index;

              const unavailable =
                item.inStock === false ||
                (item.stock != null && Number(item.stock) < 1);

              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={unavailable || adding}
                  onClick={() => {
                    setSelectedVariant(index);
                    setError("");
                  }}
                  aria-pressed={selected}
                  title={item.label}
                  className={`inline-flex min-h-8 min-w-11 max-w-full cursor-pointer items-center justify-center rounded-full border px-3 py-1 font-heading text-[10px] font-medium tracking-[0.025em] uppercase transition-all duration-300 [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed @[250px]:min-h-9 @[250px]:px-4 @[250px]:text-[11px] ${
                    selected
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-surface text-muted enabled:hover:border-primary enabled:hover:bg-white enabled:hover:text-primary"
                  } ${unavailable ? "opacity-40 line-through" : ""}`}
                >
                  {item.label}
                </button>
              );
            })}

            {hiddenCount > 0 && onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(product)}
                aria-label={`View ${hiddenCount} more variants`}
                className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-full border border-dashed border-secondary bg-white px-2 font-heading text-[11px] font-medium text-muted transition-all duration-300 hover:border-primary hover:text-primary @[250px]:min-h-9 @[250px]:min-w-9"
              >
                +{hiddenCount}
              </button>
            )}
          </div>
        )}

        {/* ==========================================
          PURCHASE AREA
      ========================================== */}

        <div className="mt-auto pt-4 @[250px]:pt-5">
          {/* Fine Divider */}
          <div className="mb-3 h-px w-full bg-linear-to-r from-black/10 via-black/10 to-transparent @[250px]:mb-4" />

          <div className="flex items-center justify-between gap-2">
            {/* Price */}
            <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
              {/* Original Price */}
              {hasPrice &&
                variant?.compareAt != null &&
                Number(variant.compareAt) > Number(variant.price) && (
                  <span className="font-sans text-[10px] leading-tight font-normal text-muted line-through tabular-nums @[250px]:text-xs">
                    {formatPrice(variant.compareAt)}
                  </span>
                )}

              {/* Current Price */}
              {hasPrice && variant?.price != null ? (
                <span className="font-heading text-[clamp(1rem,7.5cqw,1.45rem)] leading-tight font-semibold tracking-[-0.045em] text-primary tabular-nums">
                  {formatPrice(variant.price)}
                </span>
              ) : (
                <span className="font-sans text-xs font-medium text-muted">
                  Price pending
                </span>
              )}

              {!inStock && (
                <span className="font-sans text-[10px] text-muted @[250px]:hidden">
                  Sold Out
                </span>
              )}
            </div>

            {/* ==========================================
              ADD TO CART
          ========================================== */}

            {/* ADD TO CART */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!canAdd || adding}
              aria-busy={adding}
              aria-label={
                adding
                  ? `Adding ${product.name} to cart`
                  : !inStock
                    ? `${product.name} is out of stock`
                    : !hasPrice || !canAdd
                      ? `${product.name} is unavailable`
                      : `Add ${product.name} to cart`
              }
              title={
                !inStock
                  ? "Out of Stock"
                  : !canAdd
                    ? "Unavailable"
                    : "Add to Cart"
              }
              className="btn-primary group/cart h-11! min-w-11! shrink-0 gap-2! rounded-full! px-3! shadow-none! disabled:cursor-not-allowed disabled:border-border! disabled:bg-border! disabled:text-muted! disabled:opacity-70! @[260px]:h-[50px]! @[260px]:px-4! @[300px]:gap-2.5! @[300px]:px-5!"
            >
              {adding ? (
                <LoaderCircle
                  aria-hidden="true"
                  strokeWidth={2}
                  className="size-5! shrink-0 animate-spin motion-reduce:animate-none"
                />
              ) : (
                <>
                  {/* Mobile Cart Icon */}
                  <ShoppingBag
                    aria-hidden="true"
                    strokeWidth={1.8}
                    className="size-5! shrink-0 @[260px]:hidden"
                  />

                  {/* Desktop Button Text */}
                  <span className="hidden font-heading text-[12px] leading-none font-semibold tracking-[0.015em] whitespace-nowrap @[260px]:inline @[300px]:text-[13px]">
                    {!inStock
                      ? "Sold Out"
                      : !canAdd
                        ? "Unavailable"
                        : "Add to Cart"}
                  </span>

                  {/* Desktop Plus Icon */}
                  <Plus
                    aria-hidden="true"
                    strokeWidth={2}
                    className="hidden size-[19px]! shrink-0 transition-transform duration-500 ease-out motion-safe:group-hover/cart:rotate-90 @[260px]:block"
                  />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-xs leading-relaxed text-red-700"
          >
            {error}
          </p>
        )}
      </div>
    </article>
  );
}
