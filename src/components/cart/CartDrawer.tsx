"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowUpRight, Trash2, X } from "lucide-react";
import { formatCartMoney, useCart } from "@/context/CartContext";
import CartLineItem from "./CartLineItem";
import CartSuggestions from "./CartSuggestions";
import FreeShippingProgress from "./FreeShippingProgress";

export default function CartDrawer() {
  const { isOpen, closeCart, clearCart, items, itemCount, subtotal, hydrated } =
    useCart();

  const closeRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();

      if (event.key !== "Tab") return;

      const focusables = [
        ...(dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex="0"]'
        ) || []),
      ].filter((element) => element.getClientRects().length > 0);

      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;

      document.removeEventListener("keydown", onKeyDown);

      previouslyFocusedRef.current?.focus?.();
    };
  }, [isOpen, closeCart]);

  if (!hydrated) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] transition-[visibility] duration-500 motion-reduce:transition-none ${
        isOpen ? "visible" : "pointer-events-none invisible"
      }`}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      {/* ==========================================
        BACKGROUND OVERLAY
    ========================================== */}

      <button
        type="button"
        tabIndex={-1}
        onClick={closeCart}
        aria-label="Close cart"
        className={`absolute inset-0 cursor-default bg-black/40 backdrop-blur-[6px] transition-opacity duration-500 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* ==========================================
        CART DRAWER
    ========================================== */}

      <aside
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className={`absolute inset-y-0 right-0 flex h-dvh w-full max-w-140 flex-col overflow-hidden bg-white shadow-[-20px_0_80px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:rounded-l-[30px] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* ==========================================
          CART HEADER
      ========================================== */}

        <header className="relative flex shrink-0 items-center justify-between gap-3 border-b border-black/[0.075] bg-white px-4 py-5 sm:px-6 sm:py-6">
          {/* Cart Identity */}

          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
            {/* Shopping Bag */}

            <div className="relative shrink-0">
              <span className="flex size-11 items-center justify-center rounded-full bg-linear-to-br from-[#454545] via-primary to-primary-dark text-white shadow-[0_4px_12px_rgba(0,0,0,0.12)] sm:size-[52px]">
                <ShoppingBag
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-[21px] sm:size-6"
                />
              </span>

              {/* Quantity Badge */}

              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-[21px] min-w-[21px] items-center justify-center rounded-full border-2 border-white bg-linear-to-br from-[#eeeeee] to-[#bcbcbc] px-1 font-heading text-[10px] leading-none font-bold text-primary">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              )}
            </div>

            {/* Header Content */}

            <div className="min-w-0">
              <h2
                id="cart-drawer-title"
                className="font-heading text-[19px] leading-tight font-medium tracking-[-0.025em] whitespace-nowrap text-primary sm:text-[25px]"
              >
                Your Cart
              </h2>

              <p
                aria-live="polite"
                className="mt-1 font-sans text-xs text-muted sm:text-[13px]"
              >
                {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
              </p>
            </div>
          </div>

          {/* ==========================================
            HEADER ACTIONS
        ========================================== */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Clear Cart */}

            {items.length > 0 && (
              <button
                type="button"
                onClick={() => clearCart()}
                aria-label="Clear all items from cart"
                title="Clear Cart"
                className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-white px-3 text-muted transition-all duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-11 sm:px-4"
              >
                <Trash2
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-4 transition-transform duration-300 motion-safe:group-hover:-rotate-6"
                />

                <span className="hidden font-heading text-[11px] font-medium whitespace-nowrap sm:inline">
                  Clear Cart
                </span>
              </button>
            )}

            {/* Close Cart */}

            <button
              ref={closeRef}
              type="button"
              onClick={closeCart}
              aria-label="Close cart drawer"
              className="group grid size-10 shrink-0 place-items-center rounded-full border border-black/[0.07] bg-[#f4f4f4] text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-11"
            >
              <X
                aria-hidden="true"
                strokeWidth={1.6}
                className="size-5 transition-transform duration-500 ease-out motion-safe:group-hover:rotate-90"
              />
            </button>
          </div>
        </header>

        {/* ==========================================
          CART BODY
      ========================================== */}

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[200px_minmax(0,1fr)]">
          {/* ==========================================
            PRODUCT SUGGESTIONS
        ========================================== */}

          <aside
            aria-label="You may also like"
            className="relative hidden min-h-0 overflow-y-auto overscroll-contain border-r border-black/[0.065] bg-linear-to-b from-[#f5f5f5] via-[#fafafa] to-[#f3f3f3] px-3.5 py-5 lg:block"
          >
            {/* Suggestions Header */}

            <div className="mb-5 px-1">
              <h3 className="font-heading text-[15px] leading-snug font-semibold tracking-[-0.025em] text-primary">
                You May Also Like
              </h3>
            </div>

            <CartSuggestions />
          </aside>

          {/* ==========================================
            MAIN CART CONTENT
        ========================================== */}

          <div className="relative flex min-h-0 min-w-0 flex-col bg-white">
            {/* Scrollable Area */}

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-5 pb-7 sm:px-5">
              {/* Shipping Progress */}

              <FreeShippingProgress compact />

              {!items.length ? (
                /* ==========================================
                  EMPTY CART
              ========================================== */

                <div className="flex min-h-[360px] flex-col items-center justify-center px-3 py-10 text-center">
                  {/* Empty Bag Visual */}

                  <div className="relative mb-6 flex size-[110px] items-center justify-center">
                    {/* Outer Ring */}

                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-black/[0.055]"
                    />

                    {/* Inner Ring */}

                    <span
                      aria-hidden="true"
                      className="absolute inset-2 rounded-full border border-black/[0.065]"
                    />

                    {/* Silver Icon */}

                    <span className="relative flex size-[76px] items-center justify-center rounded-full border border-black/[0.05] bg-linear-to-br from-white via-[#f6f6f6] to-[#e0e0e0] shadow-[0_6px_20px_rgba(0,0,0,0.06),inset_0_2px_3px_rgba(255,255,255,0.95)]">
                      <ShoppingBag
                        aria-hidden="true"
                        strokeWidth={1.25}
                        className="size-8 text-primary"
                      />
                    </span>
                  </div>

                  {/* Empty Cart Content */}

                  <h3 className="font-heading text-[22px] leading-tight font-medium tracking-[-0.025em] text-primary sm:text-[25px]">
                    Your cart is empty
                  </h3>

                  <p className="mt-3 max-w-[260px] font-sans text-sm leading-[1.7] text-muted">
                    Explore our collection of research peptides and laboratory
                    compounds.
                  </p>

                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="btn-primary mt-7"
                  >
                    Shop Collection
                    <ArrowUpRight
                      size={17}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              ) : (
                /* ==========================================
                  CART ITEMS
              ========================================== */

                <div className="mt-6">
                  {/* Items Heading */}

                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="font-heading text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                      Your Selection
                    </h3>

                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-linear-to-r from-black/10 to-transparent"
                    />
                  </div>

                  {/* Products */}

                  <div className="space-y-3">
                    {items.map((item) => (
                      <CartLineItem
                        key={item.key}
                        item={item}
                        onNavigate={closeCart}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ==========================================
              CART FOOTER
          ========================================== */}

            {items.length > 0 && (
              <footer className="relative z-10 shrink-0 rounded-t-[26px] border-t border-black/[0.075] bg-white px-4 pt-5 pb-[calc(18px+env(safe-area-inset-bottom))] shadow-[0_-10px_35px_rgba(0,0,0,0.045)] sm:px-5 sm:pt-6">
                {/* Subtotal */}

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-heading text-[17px] font-semibold tracking-[-0.025em] text-primary sm:text-lg">
                      Subtotal
                    </p>

                    <p className="mt-1 font-sans text-xs text-muted">
                      Before shipping and taxes
                    </p>
                  </div>

                  {/* Price */}

                  <span
                    aria-live="polite"
                    className="font-heading text-[25px] leading-none font-semibold tracking-[-0.045em] text-primary tabular-nums sm:text-[29px]"
                  >
                    {formatCartMoney(subtotal)}
                  </span>
                </div>

                {/* Cart Actions */}

                <div className="mt-5 grid grid-cols-[0.85fr_1.15fr] gap-2.5 sm:gap-3">
                  {/* View Cart */}

                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="group inline-flex h-12 min-w-0 items-center justify-center gap-2 rounded-full border border-black/20 bg-white px-3 font-heading text-[11px] font-semibold tracking-[0.025em] whitespace-nowrap text-primary uppercase transition-all duration-300 hover:border-primary hover:bg-[#f3f3f3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-[52px] sm:text-xs"
                  >
                    View Cart
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.6}
                      className="size-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </Link>

                  {/* Checkout */}

                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="btn-primary h-12! min-w-0 w-full gap-2! px-3! text-[11px]! sm:h-[52px]! sm:px-4! sm:text-xs!"
                  >
                    <ShoppingBag
                      size={17}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    Checkout
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </Link>
                </div>

              
              </footer>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
