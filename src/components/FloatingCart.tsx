"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FloatingCart() {
  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`Open shopping cart, ${cartCount} ${
        cartCount === 1 ? "item" : "items"
      }`}
      title="View Cart"
      className="group fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-50 isolate flex size-[52px] cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#181818] text-white shadow-[0_6px_24px_rgba(0,0,0,0.20),0_2px_6px_rgba(0,0,0,0.10)] transition-[transform,box-shadow,bottom] duration-500 ease-out hover:shadow-[0_10px_32px_rgba(0,0,0,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-safe:hover:-translate-y-1 motion-safe:active:scale-95 sm:right-7 sm:bottom-[calc(28px+env(safe-area-inset-bottom))] sm:size-[58px] max-lg:[body:has([data-sticky-cart=visible])_&]:bottom-[calc(96px+env(safe-area-inset-bottom))]"
    >
      {/* Graphite Surface */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span className="absolute inset-0 bg-linear-to-br from-[#414141] via-[#222222] to-[#101010]" />

        {/* Metallic Inner Edge */}
        <span className="absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),inset_0_-1px_2px_rgba(0,0,0,0.25)]" />

        {/* Liquid Silver Hover */}
        <span className="absolute top-full left-1/2 aspect-square w-[180%] -translate-x-1/2 scale-0 rounded-full bg-linear-to-br from-white via-[#f5f5f5] to-[#dedede] transition-[scale,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[70%] group-hover:scale-100 motion-reduce:transition-none" />
      </span>

      {/* Shopping Bag */}
      <ShoppingBag
        aria-hidden="true"
        strokeWidth={1.55}
        className="relative z-10 size-[23px] text-white transition-all duration-500 ease-out group-hover:text-primary motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105 sm:size-[26px]"
      />

      {/* Silver Cart Counter */}
      {cartCount > 0 && (
        <span
          key={cartCount}
          aria-hidden="true"
          className="cart-counter absolute -top-1.5 -right-1.5 z-20 flex h-[22px] min-w-[22px] items-center justify-center rounded-full border-2 border-[#202020] bg-linear-to-br from-white via-[#eeeeee] to-[#bcbcbc] px-1 font-heading text-[11px] leading-none font-bold text-[#151515] tabular-nums shadow-[0_2px_6px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] sm:h-6 sm:min-w-6 sm:text-xs"
        >
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}

      <style jsx>{`
        .cart-counter {
          animation: cart-pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes cart-pop {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }

          65% {
            transform: scale(1.15);
            opacity: 1;
          }

          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cart-counter {
            animation: none;
          }
        }
      `}</style>
    </button>
  );
}
