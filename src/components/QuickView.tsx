"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  FlaskConical,
  Minus,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/products";
import {
  PACK_OPTIONS,
  getPackPrice,
  formatMoney,
} from "@/data/product-detail-config";

export default function QuickView({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useCart();
  const [cartError, setCartError] = useState("");
  const titleId = useId();
  const [selectedVariant, setSelectedVariant] = useState(
    product.defaultVariant ?? 0
  );
  const [selectedPack, setSelectedPack] = useState(1);
  const [quantity, setQuantity] = useState(1);

  const variant = product.variants[selectedVariant];

  const pack = PACK_OPTIONS.find((item) => item.quantity === selectedPack);
  const packSize = pack?.quantity ?? 1;

  const hasPrice = variant?.price != null;
  const unitPrice = hasPrice ? Number(variant.price) : 0;

  const bundleActive = Boolean(pack && packSize > 1 && quantity >= packSize);
  const discount = bundleActive ? (pack?.discountPercent ?? 0) : 0;

  const extraBottles = bundleActive ? quantity - packSize : 0;

  const totalPrice = bundleActive
    ? Math.round(
        (getPackPrice(unitPrice, packSize, discount) +
          extraBottles * unitPrice) *
          100
      ) / 100
    : Math.round(quantity * unitPrice * 100) / 100;

  const stock =
    variant?.stock == null ? Infinity : Math.max(0, Number(variant.stock));

  const inStock = variant?.inStock !== false && stock > 0 && quantity <= stock;

  const canAdd =
    hasPrice && Number.isFinite(unitPrice) && unitPrice >= 0 && inStock;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const handleAddToCart = () => {
    if (!canAdd) return;

    try {
      setCartError("");

      if (bundleActive) {
        addItem(product, variant, 1, { packSize });

        if (extraBottles > 0) {
          addItem(product, variant, extraBottles, { packSize: 1 });
        }
      } else {
        addItem(product, variant, quantity, { packSize: 1 });
      }

      onClose();
    } catch (error) {
      setCartError(
        error instanceof Error
          ? error.message
          : "Unable to add product to cart."
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-3 backdrop-blur-[6px] sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="quick-view-panel relative max-h-[94dvh] w-full max-w-[920px] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[24px] border border-white/60 bg-white p-3 shadow-[0_30px_100px_rgba(0,0,0,0.22)] sm:rounded-[32px] sm:p-4"
      >
        {/* ==========================================
          CLOSE BUTTON
      ========================================== */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="group absolute top-4 right-4 z-30 flex size-9 shrink-0 items-center justify-center rounded-full border border-black/[0.07] bg-white text-primary shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white sm:top-6 sm:right-6 sm:size-10"
        >
          <X
            size={18}
            strokeWidth={1.7}
            className="transition-transform duration-500 group-hover:rotate-90"
          />
        </button>

        {/* ==========================================
          MAIN GRID
      ========================================== */}

        <div className="grid min-w-0 gap-0 md:grid-cols-[41%_minmax(0,1fr)]">
          {/* ==========================================
            DESKTOP PRODUCT IMAGE
        ========================================== */}

          <div className="relative isolate hidden min-h-[460px] flex-col overflow-hidden rounded-[24px] border border-black/[0.055] bg-surface md:flex">
            {/* Silver Studio Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: `
                radial-gradient(
                  ellipse 85% 75% at 50% 40%,
                  #ffffff 0%,
                  #f7f7f7 55%,
                  transparent 100%
                ),
                linear-gradient(
                  145deg,
                  #f1f1f1 0%,
                  #f6f6f6 50%,
                  #e5e5e5 100%
                )
              `,
              }}
            />

            {/* Product Image */}
            <div className="relative flex min-h-60 flex-1 items-center justify-center">
              {variant?.image || product.image ? (
                <Image
                  key={variant?.image || product.image}
                  src={variant?.image || product.image || ""}
                  alt={`${product.name} ${variant?.label ?? ""}`}
                  fill
                  priority
                  sizes="380px"
                  className="pointer-events-none scale-[1.08] object-cover mix-blend-multiply select-none"
                />
              ) : (
                <FlaskConical
                  size={65}
                  strokeWidth={1.2}
                  className="text-primary/30"
                />
              )}
            </div>

            {/* Research Use Only */}
            <div className="relative z-10 flex items-center justify-center gap-2 px-4 pb-6">
              <FlaskConical
                size={16}
                strokeWidth={1.6}
                className="text-muted"
              />

              <span className="font-heading text-[10px] font-medium tracking-[0.14em] text-muted uppercase">
                Research Use Only
              </span>
            </div>
          </div>

          {/* ==========================================
            PRODUCT INFORMATION
        ========================================== */}

          <div className="flex min-w-0 flex-col px-1 pb-1 sm:px-3 sm:pb-3 md:px-6 md:py-5 lg:px-8">
            {/* ==========================================
              MOBILE PRODUCT HEADER
          ========================================== */}

            <div className="flex min-w-0 items-center gap-3.5 pr-10 md:hidden">
              {/* Compact Product Image */}
              <div className="relative size-[90px] shrink-0 overflow-hidden rounded-[17px] border border-black/[0.06] bg-linear-to-br from-[#f8f8f8] via-[#f2f2f2] to-[#e9e9e9] sm:size-[105px]">
                {variant?.image || product.image ? (
                  <Image
                    key={variant?.image || product.image}
                    src={variant?.image || product.image || ""}
                    alt={`${product.name} ${variant?.label ?? ""}`}
                    fill
                    priority
                    sizes="105px"
                    className="pointer-events-none scale-[1.23] object-contain mix-blend-multiply select-none"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center">
                    <FlaskConical
                      size={34}
                      strokeWidth={1.3}
                      className="text-primary/30"
                    />
                  </div>
                )}
              </div>

              {/* Mobile Product Details */}
              <div className="min-w-0 flex-1">
                <h2
                  id={`${titleId}-mobile`}
                  className="font-heading text-[clamp(1rem,4.8vw,1.5rem)] leading-tight font-semibold tracking-[-0.04em] text-primary normal-case [overflow-wrap:anywhere]"
                >
                  {product.name}
                </h2>

                <div className="mt-2 flex items-center gap-1.5">
                  <FlaskConical
                    size={13}
                    strokeWidth={1.6}
                    className="shrink-0 text-muted"
                  />

                  <span className="font-sans text-[11px] font-medium text-muted sm:text-xs">
                    Research Use Only
                  </span>
                </div>

                {/* Mobile Price */}
                {hasPrice && (
                  <span className="mt-2 block font-heading text-base font-semibold tracking-[-0.025em] text-primary tabular-nums">
                    {formatMoney(unitPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* ==========================================
              DESKTOP PRODUCT HEADER
          ========================================== */}

            <div className="hidden pr-8 md:block">
              {/* Product Name */}
              <h2 className="font-heading text-[clamp(1.65rem,2.3vw,2.125rem)] leading-tight font-medium tracking-[-0.04em] text-primary normal-case">
                {product.name}
              </h2>

              {/* Price & Availability */}
              <div className="mt-3 flex items-center gap-4">
                {hasPrice && (
                  <span className="font-heading text-[22px] leading-tight font-semibold tracking-[-0.035em] text-primary tabular-nums">
                    {formatMoney(unitPrice)}
                  </span>
                )}
              </div>
            </div>

            {/* Accessible Dialog Title */}
            <span id={titleId} className="sr-only">
              {product.name} Quick View
            </span>

            {/* ==========================================
              STRENGTH SELECTION
          ========================================== */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-border/80 py-3.5 md:mt-6 md:py-4">
              <span className="font-heading text-[13px] font-semibold tracking-[-0.015em] text-primary sm:text-sm">
                Strength
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {product.variants.map((item, index) => {
                  const selected = selectedVariant === index;

                  const unavailable =
                    item.inStock === false ||
                    (item.stock != null && Number(item.stock) < 1);

                  return (
                    <button
                      key={item.id || index}
                      type="button"
                      disabled={unavailable}
                      onClick={() => {
                        setSelectedVariant(index);
                        setSelectedPack(1);
                        setQuantity(1);
                        setCartError("");
                      }}
                      aria-pressed={selected}
                      className={`inline-flex h-9 min-w-[72px] items-center justify-center gap-2 rounded-full border px-4 font-heading text-[11px] font-semibold tracking-[0.025em] uppercase transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40 sm:text-xs ${
                        selected
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-surface text-primary hover:border-primary"
                      }`}
                    >
                      {selected && (
                        <span className="size-1.5 rounded-full bg-secondary-light" />
                      )}

                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bundle Heading */}
            <div className="mt-5 mb-3.5 flex items-center justify-between gap-3 md:mt-6">
              <h3 className="font-heading text-[16px] font-semibold tracking-[-0.025em] text-primary normal-case sm:text-[18px]">
                Bundle & Save
              </h3>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] bg-linear-to-r from-[#eeeeee] via-[#fafafa] to-[#e7e7e7] px-3 py-1.5 font-heading text-[10px] leading-none font-semibold tracking-[0.025em] text-primary uppercase sm:text-[11px]">
                <span className="size-1.5 rounded-full bg-primary" />
                Up to{" "}
                {Math.max(...PACK_OPTIONS.map((item) => item.discountPercent))}%
                Off
              </span>
            </div>

            {/* ==========================================
              BUNDLE CARDS
          ========================================== */}

            <div className="flex flex-col gap-2.5">
              {PACK_OPTIONS.map((item) => {
                const selected = selectedPack === item.quantity;

                const unavailable =
                  variant?.inStock === false || item.quantity > stock;

                const packPrice = getPackPrice(
                  unitPrice,
                  item.quantity,
                  item.discountPercent
                );

                const pricePerVial = packPrice / item.quantity;

                return (
                  <button
                    key={item.quantity}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selected}
                    onClick={() => {
                      const nextPack = selected ? 1 : item.quantity;

                      setSelectedPack(nextPack);
                      setQuantity(nextPack);
                      setCartError("");
                    }}
                    className={`group/pack relative isolate flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-[17px] border p-2 text-left transition-all duration-400 ease-out disabled:cursor-not-allowed disabled:opacity-40 sm:gap-4 sm:rounded-[20px] sm:p-2.5 ${
                      selected
                        ? "border-primary bg-primary text-white shadow-[0_6px_18px_rgba(0,0,0,0.12)]"
                        : "border-black/10 bg-white text-primary enabled:hover:border-secondary-dark enabled:hover:bg-[#f8f8f8]"
                    }`}
                  >
                    {/* Selected Graphite Background */}
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-primary-dark via-[#252525] to-primary"
                      />
                    )}

                    {/* ==========================================
            STATIC VIAL IMAGE
        ========================================== */}

                    <span
                      className={`relative flex size-[56px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] transition-all duration-300 sm:size-[66px] sm:rounded-[15px] ${
                        selected
                          ? "bg-linear-to-br from-white via-[#f5f5f5] to-[#d5d5d5]"
                          : "bg-linear-to-br from-[#fafafa] via-[#f3f3f3] to-[#eaeaea]"
                      }`}
                    >
                      {/* Vial Shadow */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 left-1/2 h-1.5 w-7 -translate-x-1/2 rounded-full bg-black/15 blur-[3px]"
                      />

                      <Image
                        src="/assets-v/pack-vial.png"
                        alt=""
                        fill
                        sizes="66px"
                        className="pointer-events-none object-contain p-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none motion-safe:group-hover/pack:-translate-y-0.5 motion-safe:group-hover/pack:scale-110"
                      />
                    </span>

                    {/* ==========================================
            BUNDLE INFORMATION
        ========================================== */}

                    <span className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
                      {/* Pack Name */}
                      <span
                        className={`font-heading text-[13px] leading-tight font-semibold tracking-[-0.025em] transition-colors duration-300 sm:text-[16px] ${
                          selected ? "text-white" : "text-primary"
                        }`}
                      >
                        {item.label}
                      </span>

                      {/* Discount Badge */}
                      {item.discountPercent > 0 ? (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-heading text-[9px] leading-none font-semibold tracking-[0.035em] whitespace-nowrap uppercase transition-all duration-300 sm:text-[10px] ${
                            selected
                              ? "bg-white text-primary"
                              : "bg-[#ededed] text-primary"
                          }`}
                        >
                          <span className="size-1 rotate-45 bg-current" />
                          Save {item.discountPercent}%
                        </span>
                      ) : (
                        <span
                          className={`font-sans text-[11px] leading-none font-normal sm:text-xs ${
                            selected ? "text-white/65" : "text-muted"
                          }`}
                        >
                          Standard Price
                        </span>
                      )}
                    </span>

                    {/* ==========================================
            PRICE INFORMATION
        ========================================== */}

                    <span className="flex shrink-0 flex-col items-end gap-1 text-right">
                      {/* Total Price */}
                      <span
                        className={`font-heading text-[15px] leading-tight font-semibold tracking-[-0.035em] tabular-nums transition-colors duration-300 sm:text-[19px] ${
                          selected ? "text-white" : "text-primary"
                        }`}
                      >
                        {hasPrice ? formatMoney(packPrice) : "—"}
                      </span>

                      {/* Price Per Vial */}
                      {hasPrice && (
                        <span
                          className={`font-sans text-[10px] leading-tight font-normal whitespace-nowrap tabular-nums sm:text-xs ${
                            selected ? "text-white/65" : "text-muted"
                          }`}
                        >
                          {formatMoney(pricePerVial)} / vial
                        </span>
                      )}
                    </span>

                    {/* ==========================================
            CUSTOM SELECTION INDICATOR
        ========================================== */}

                    <span
                      aria-hidden="true"
                      className={`mr-1 flex size-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:mr-2 sm:size-[23px] ${
                        selected
                          ? "border-white bg-white"
                          : "border-secondary bg-transparent group-hover/pack:border-primary"
                      }`}
                    >
                      <Check
                        strokeWidth={2.5}
                        className={`size-3 text-primary transition-all duration-300 sm:size-3.5 ${
                          selected
                            ? "scale-100 opacity-100"
                            : "scale-50 opacity-0"
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ==========================================
              PURCHASE ACTIONS
          ========================================== */}

            <div className="mt-auto pt-5 md:pt-6">
              <div className="flex w-full min-w-0 items-center gap-2.5 sm:gap-3">
                {/* Quantity Selector */}
                <div className="flex h-12 shrink-0 items-center justify-between rounded-full border border-border bg-surface px-1 sm:h-[52px] sm:px-2">
                  {/* Minus */}
                  <button
                    type="button"
                    onClick={() => {
                      const nextQuantity = Math.max(1, quantity - 1);

                      const nextPack = [...PACK_OPTIONS]
                        .reverse()
                        .find((item) => nextQuantity >= item.quantity);

                      setQuantity(nextQuantity);
                      setSelectedPack(nextPack?.quantity ?? 1);
                      setCartError("");
                    }}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="flex size-8 items-center justify-center rounded-full text-primary transition-all duration-300 enabled:hover:bg-white enabled:hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
                  >
                    <Minus size={16} strokeWidth={1.8} />
                  </button>

                  {/* Quantity */}
                  <span className="min-w-6 text-center font-heading text-sm font-semibold text-primary tabular-nums sm:min-w-8 sm:text-base">
                    {quantity}
                  </span>

                  {/* Plus */}
                  <button
                    type="button"
                    onClick={() => {
                      const nextQuantity = Math.min(stock, quantity + 1);

                      const nextPack = [...PACK_OPTIONS]
                        .reverse()
                        .find((item) => nextQuantity >= item.quantity);

                      setQuantity(nextQuantity);
                      setSelectedPack(nextPack?.quantity ?? 1);
                      setCartError("");
                    }}
                    disabled={variant?.inStock === false || quantity >= stock}
                    aria-label="Increase quantity"
                    className="flex size-8 items-center justify-center rounded-full text-primary transition-all duration-300 enabled:hover:bg-white enabled:hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-30 sm:size-9"
                  >
                    <Plus size={16} strokeWidth={1.8} />
                  </button>
                </div>

                {/* Liquid Add to Cart Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!canAdd}
                  className="btn-primary h-12! min-w-0 flex-1! gap-2! px-2! text-[10px]! font-semibold! tracking-[0.015em]! shadow-none! sm:h-[52px]! sm:gap-3! sm:px-4! sm:text-xs!"
                >
                  {!inStock ? (
                    "Out of Stock"
                  ) : !hasPrice ? (
                    "Unavailable"
                  ) : (
                    <>
                      <span>Add to Cart</span>

                      <span
                        aria-hidden="true"
                        className="h-4 w-px bg-current opacity-30"
                      />

                      <span className="font-semibold tabular-nums">
                        {formatMoney(totalPrice)}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Error Message */}
              {cartError && (
                <p
                  role="alert"
                  className="mt-3 rounded-xl border border-red-100 bg-red-50 px-3 py-2 font-sans text-xs leading-relaxed text-red-700"
                >
                  {cartError}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
        QUICK VIEW ANIMATION
    ========================================== */}

      <style jsx>{`
        .quick-view-panel {
          animation: quick-view-enter 0.4s cubic-bezier(0.22, 1, 0.36, 1);

          scrollbar-width: thin;
          scrollbar-color: var(--color-secondary) transparent;
        }

        .quick-view-panel::-webkit-scrollbar {
          width: 5px;
        }

        .quick-view-panel::-webkit-scrollbar-thumb {
          background: var(--color-secondary);
          border-radius: 100px;
        }

        @keyframes quick-view-enter {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.96);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 767px) {
          .quick-view-panel {
            animation: quick-view-mobile-enter 0.4s
              cubic-bezier(0.22, 1, 0.36, 1);
          }

          @keyframes quick-view-mobile-enter {
            from {
              opacity: 0;
              transform: translateY(35px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .quick-view-panel {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
