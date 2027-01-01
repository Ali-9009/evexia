"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, FlaskConical } from "lucide-react";
import { formatCartMoney, useCart } from "@/context/CartContext";
import type { CartItem } from "@/context/CartContext";

export default function CartLineItem({
  item,
  onNavigate,
}: {
  item: CartItem;
  onNavigate?: () => void;
}) {
  const { updateQuantity, removeItem } = useCart();

  const canIncrease = item.maxStock == null || item.quantity < item.maxStock;

  const productUrl = `/products/${item.slug}`;

  const controlClass =
    "grid size-7 shrink-0 place-items-center rounded-full border border-black/[0.055] bg-white text-primary shadow-[0_2px_4px_rgba(0,0,0,0.035)] transition-all duration-300 enabled:hover:border-primary enabled:hover:bg-primary enabled:hover:text-white enabled:active:scale-90 disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <article className="group @container relative flex min-w-0 items-stretch gap-3 rounded-[20px] border border-black/[0.075] bg-white p-2.5 shadow-[0_3px_14px_rgba(0,0,0,0.025)] transition-all duration-300 hover:border-black/15 hover:shadow-[0_6px_22px_rgba(0,0,0,0.045)] sm:gap-3.5 sm:p-3">
      {/* ==========================================
          PRODUCT IMAGE
      ========================================== */}

      <Link
        href={productUrl}
        onClick={onNavigate}
        aria-label={`View ${item.name}`}
        className="group/image relative isolate flex w-[82px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-black/[0.035] bg-[#f5f5f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary @[320px]:w-[100px]"
      >
        {/* Silver Studio Background */}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(
                ellipse 85% 75% at 50% 40%,
                #ffffff 0%,
                #f7f7f7 55%,
                #eaeaea 100%
              )
            `,
          }}
        />

        {/* Product Vial */}

        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="110px"
            className="object-cover object-center mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/image:scale-110"
          />
        ) : (
          <FlaskConical
            size={30}
            strokeWidth={1.3}
            aria-hidden="true"
            className="text-primary/30"
          />
        )}
      </Link>

      {/* ==========================================
          PRODUCT INFORMATION
      ========================================== */}

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 py-0.5">
        {/* Product Header */}

        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {/* Product Name */}

            <Link
              href={productUrl}
              onClick={onNavigate}
              className="block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <h3 className="line-clamp-2 font-heading text-[15px] leading-[1.25] font-semibold tracking-[-0.025em] text-primary normal-case transition-colors duration-300 [overflow-wrap:anywhere] hover:text-muted @[320px]:text-[17px]">
                {item.name}
              </h3>
            </Link>

            {/* Strength Badge */}

            {item.variantLabel && (
              <span className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full border border-black/[0.055] bg-[#f5f5f5] px-2.5 py-1">
                <span
                  aria-hidden="true"
                  className="size-[5px] shrink-0 rotate-45 rounded-[0.5px] bg-primary"
                />

                <span className="truncate font-heading text-[10px] leading-tight font-semibold tracking-[0.035em] text-primary uppercase @[320px]:text-[11px]">
                  {item.variantLabel}
                </span>
              </span>
            )}
          </div>

          {/* ==========================================
              REMOVE PRODUCT
          ========================================== */}

          <button
            type="button"
            onClick={() => removeItem(item.key)}
            aria-label={`Remove ${item.name} from cart`}
            title="Remove Item"
            className="group/remove grid size-8 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-[#f7f7f7] text-muted transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Trash2
              aria-hidden="true"
              strokeWidth={1.6}
              className="size-[15px] transition-transform duration-300 motion-safe:group-hover/remove:-rotate-6"
            />
          </button>
        </div>

        {/* ==========================================
            QUANTITY & PRICE
        ========================================== */}

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Quantity Selector */}

          <div
            role="group"
            aria-label={`${item.name} quantity`}
            className="flex h-9 shrink-0 items-center gap-1 rounded-full border border-black/[0.08] bg-linear-to-b from-[#fafafa] to-[#efefef] px-[3px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.025)]"
          >
            {/* Decrease */}

            <button
              type="button"
              aria-label={`Decrease ${item.name} quantity`}
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              className={controlClass}
            >
              <Minus size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>

            {/* Quantity Value */}

            <span
              aria-live="polite"
              className="min-w-5 px-0.5 text-center font-heading text-[13px] font-semibold tracking-tight text-primary tabular-nums select-none"
            >
              {item.quantity}
            </span>

            {/* Increase */}

            <button
              type="button"
              aria-label={`Increase ${item.name} quantity`}
              disabled={!canIncrease}
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              className={controlClass}
            >
              <Plus size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          {/* ==========================================
              PRODUCT PRICE
          ========================================== */}

          <div className="ml-auto flex min-w-0 flex-col items-end">
            {/* Unit Price */}

            {item.quantity > 1 && (
              <span className="mb-0.5 font-sans text-[10px] leading-tight text-muted tabular-nums @[320px]:text-[11px]">
                {formatCartMoney(item.price)} each
              </span>
            )}

            {/* Total Price */}

            <span
              aria-live="polite"
              className="font-heading text-[16px] leading-tight font-semibold tracking-[-0.035em] whitespace-nowrap text-primary tabular-nums @[320px]:text-[19px]"
            >
              {formatCartMoney(item.price * item.quantity)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
