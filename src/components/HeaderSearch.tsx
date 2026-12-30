"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowRight,
  ArrowUpRight,
  Search,
  X,
  PackageSearch,
  FlaskConical,
} from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";

/* ==========================================
   AVAILABLE PRODUCTS
========================================== */

const availableProducts = products.filter(
  (product) => product.active !== false
);

/* ==========================================
   PRICE FORMATTER
========================================== */

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));

/* ==========================================
   SEARCH NORMALIZATION
========================================== */

const normalizeSearch = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, "");

/* ==========================================
   PRODUCT RESULT CARD
========================================== */

function ProductResult({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const variants = product.variants || [];

  const variant = variants[product.defaultVariant ?? 0] || variants[0];

  const inStock =
    variant != null &&
    variant.inStock !== false &&
    (variant.stock == null || Number(variant.stock) > 0);

  const image = variant?.image || product.image;

  return (
    <Link
      href={`/products/${product.slug}`}
      onClick={onClose}
      className="group @container relative block min-w-0 rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      {/* Product Image */}
      <div className="relative isolate aspect-square overflow-hidden rounded-[18px] border border-black/[0.055] bg-[#f2f2f2] transition-all duration-500 group-hover:border-secondary sm:rounded-[24px]">
        {/* Silver Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(
                ellipse 80% 75% at 50% 40%,
                #ffffff 0%,
                #f7f7f7 55%,
                #eeeeee 100%
              )
            `,
          }}
        />

        {/* Product */}
        {image ? (
          <Image
            src={image}
            alt={`${product.name} ${variant?.label ?? ""}`}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 260px"
            className="pointer-events-none object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] select-none motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-110"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <FlaskConical
              size={42}
              strokeWidth={1.3}
              className="text-primary/30"
              aria-hidden="true"
            />
          </div>
        )}

        {/* Strength */}
        {variant?.label && (
          <span className="absolute top-2.5 left-2.5 rounded-full border border-black/[0.05] bg-white/85 px-2.5 py-1.5 font-heading text-[9px] leading-none font-semibold tracking-[0.04em] text-primary uppercase backdrop-blur-md sm:top-3.5 sm:left-3.5 sm:px-3 sm:py-2 sm:text-[11px]">
            {variant.label}
          </span>
        )}

        {/* Product Arrow */}
        <span className="absolute right-2.5 bottom-2.5 flex size-8 items-center justify-center rounded-full border border-black/[0.06] bg-white text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white sm:right-3.5 sm:bottom-3.5 sm:size-10">
          <ArrowUpRight
            strokeWidth={1.7}
            aria-hidden="true"
            className="size-4 transition-transform duration-500 group-hover:rotate-45 sm:size-5"
          />
        </span>

        {/* Stock */}
        {!inStock && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 font-sans text-[10px] text-muted">
            Sold Out
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="mt-3 flex flex-col items-start gap-1 px-0.5 sm:mt-4 @[240px]:flex-row @[240px]:items-center @[240px]:justify-between @[240px]:gap-3">
        <h3 className="font-heading text-[15px] leading-tight font-medium tracking-[-0.025em] text-primary normal-case transition-colors duration-300 group-hover:text-muted sm:text-lg">
          {product.name}
        </h3>

        {variant?.price != null && (
          <span className="shrink-0 font-heading text-sm font-semibold tracking-[-0.025em] text-primary tabular-nums sm:text-base">
            {formatPrice(variant.price)}
          </span>
        )}
      </div>
    </Link>
  );
}

/* ==========================================
   FULL SCREEN SEARCH
========================================== */

export default function HeaderSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();

  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  /* ==========================================
     SEARCH RESULTS
  ========================================== */

  const searchResults = useMemo(() => {
    const search = normalizeSearch(query);

    if (!search) return [];

    return availableProducts
      .map((product) => {
        const name = normalizeSearch(product.name);

        const slug = normalizeSearch(product.slug);

        const searchableText = normalizeSearch(
          [
            product.name,
            product.slug,
            product.category,
            product.description,
            product.badge,
            ...(product.variants || []).map((variant) => variant.label),
          ]
            .filter(Boolean)
            .join(" ")
        );

        if (!searchableText.includes(search)) return null;

        const score =
          name === search
            ? 100
            : name.startsWith(search)
              ? 80
              : name.includes(search)
                ? 60
                : slug.includes(search)
                  ? 40
                  : 20;

        return {
          ...product,
          searchScore: score,
        };
      })
      .filter(
        (
          result
        ): result is Product & {
          searchScore: number;
        } => result !== null
      )
      .sort((a, b) => b.searchScore - a.searchScore);
  }, [query]);

  /* ==========================================
     SUGGESTED PRODUCTS
  ========================================== */

  const suggestedProducts = useMemo(() => {
    const featured = availableProducts.filter((product) =>
      /featured|best.?sell|popular/i.test(product.badge || "")
    );

    const remaining = availableProducts.filter(
      (product) => !featured.includes(product)
    );

    return [...featured, ...remaining].slice(0, 4);
  }, []);

  const suggestedSearches = suggestedProducts.map((product) => product.name);

  /* ==========================================
     CLOSE SEARCH
  ========================================== */

  const closeSearch = useCallback(() => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }

    setQuery("");
    onClose();
  }, [onClose]);

  /* ==========================================
     OPEN MODAL & LOCK BACKGROUND SCROLL
  ========================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!open) {
      if (dialog.open) {
        dialog.close();
      }

      setQuery("");
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    dialog.scrollTop = 0;

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus({
        preventScroll: true,
      });
    });

    return () => {
      cancelAnimationFrame(frame);

      if (dialog.open) {
        dialog.close();
      }
    };
  }, [open]);

  /* ==========================================
     SUBMIT SEARCH
  ========================================== */

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!searchResults.length) return;

    router.push(`/products/${searchResults[0].slug}`);

    closeSearch();
  };

  /* ==========================================
     CLEAR SEARCH
  ========================================== */

  const clearSearch = () => {
    setQuery("");

    inputRef.current?.focus();
  };

  const hasQuery = Boolean(query.trim());

  const displayedProducts = hasQuery ? searchResults : suggestedProducts;

  return (
    <dialog
      ref={dialogRef}
      id="header-search"
      aria-labelledby="search-heading"
      onCancel={(event) => {
        event.preventDefault();
        closeSearch();
      }}
      className="evexia-search fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto overscroll-contain border-0 bg-[#fafafa] p-0 text-primary outline-none"
    >
      {/* ==========================================
          SEARCH BACKGROUND
      ========================================== */}

      <div className="relative isolate min-h-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(
                ellipse 70% 50% at 50% 20%,
                #ffffff 0%,
                transparent 100%
              ),
              linear-gradient(
                135deg,
                #f6f6f6 0%,
                #ffffff 55%,
                #f5f5f5 100%
              )
            `,
          }}
        />

        {/* ==========================================
            TOP NAVIGATION
        ========================================== */}

        <header className="mx-auto grid w-full max-w-[1360px] grid-cols-[1fr_auto_1fr] items-center px-5 py-5 sm:px-8 lg:px-10 lg:py-7">
          {/* Left Label */}
          <div className="flex items-center gap-3">
            <span className="hidden size-1.5 rounded-full bg-primary sm:block" />

            <span className="hidden font-heading text-[11px] font-medium tracking-[0.16em] text-muted uppercase sm:block">
              Product Search
            </span>
          </div>

          {/* Center Logo */}
          <Link
            href="/"
            onClick={closeSearch}
            aria-label="EVEXIA home"
            className="justify-self-center"
          >
            <Image
              src="/assets-v/evexia.png"
              alt="EVEXIA"
              width={200}
              height={65}
              className="h-auto w-[clamp(55px,16vw,70px)] object-contain sm:w-[80px] lg:w-[90px]"
            />
          </Link>

          {/* Close Button */}
          <div className="flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="group flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-primary transition-all duration-500 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:size-13"
            >
              <X
                strokeWidth={1.5}
                aria-hidden="true"
                className="size-5 transition-transform duration-500 motion-safe:group-hover:rotate-90 sm:size-6"
              />
            </button>
          </div>
        </header>

        {/* ==========================================
            SEARCH CONTENT
        ========================================== */}

        <div className="mx-auto w-full max-w-[1180px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 lg:px-10 lg:pt-[7svh] lg:pb-20">
          {/* Search Input Area */}
          <div className="evexia-search-input mx-auto max-w-[880px]">
            <h2 id="search-heading" className="sr-only">
              Search EVEXIA products
            </h2>

            {/* Search Form */}
            <form
              role="search"
              onSubmit={handleSearch}
              className="group/search relative"
            >
              <div className="flex items-center gap-3 pb-4 sm:gap-5 sm:pb-6">
                {/* Search Icon */}
                <Search
                  aria-hidden="true"
                  strokeWidth={1.35}
                  className="size-6 shrink-0 text-primary transition-colors duration-300 sm:size-8 lg:size-10"
                />

                {/* Large Search Input */}
                <input
                  ref={inputRef}
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  spellCheck={false}
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What are you looking for?"
                  aria-label="Search products"
                  aria-controls="evexia-search-results"
                  className="min-w-0 flex-1 appearance-none border-0 bg-transparent p-0 font-heading text-[clamp(1rem,4.5vw,2.625rem)] leading-tight font-normal tracking-[-0.035em] text-primary caret-primary outline-none placeholder:text-[#a7a7a7] focus:ring-0"
                />

                {/* Clear Input */}
                {hasQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    aria-label="Clear search"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-muted transition-all duration-300 hover:bg-primary hover:text-white sm:size-10"
                  >
                    <X size={18} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                )}

                {/* Submit Search */}
                <button
                  type="submit"
                  disabled={!searchResults.length}
                  aria-label="Open first search result"
                  className="group/submit hidden size-12 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 hover:bg-primary-light disabled:cursor-default disabled:bg-accent disabled:text-secondary-dark sm:flex lg:size-14"
                >
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-6 transition-transform duration-300 motion-safe:group-hover/submit:translate-x-1"
                  />
                </button>
              </div>

              {/* Base Underline */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-black/15"
              />

              {/* Animated Focus Underline */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-primary transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/search:scale-x-100"
              />
            </form>

            {/* ==========================================
                SUGGESTED SEARCHES
            ========================================== */}

            {!hasQuery && (
              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6 sm:gap-3">
                <span className="mr-1 font-sans text-xs font-medium text-muted sm:text-sm">
                  Try searching
                </span>

                {suggestedSearches.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      setQuery(name);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-black/10 bg-white/70 px-3 py-2 font-sans text-[11px] font-medium text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white sm:px-4 sm:text-[13px]"
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ==========================================
              PRODUCT RESULTS
          ========================================== */}

          <section
            id="evexia-search-results"
            aria-labelledby="search-results-heading"
            className="evexia-search-products mt-12 sm:mt-16 lg:mt-[8svh]"
          >
            {/* Results Header */}
            <div className="mb-5 flex items-center justify-between gap-4 sm:mb-7">
              <div className="flex items-center gap-3">
                <h3
                  id="search-results-heading"
                  className="font-heading text-xs font-medium tracking-[0.1em] text-primary uppercase sm:text-sm"
                >
                  {hasQuery ? "Search Results" : "Explore Collection"}
                </h3>

                <span
                  aria-live="polite"
                  className="flex min-h-6 min-w-6 items-center justify-center rounded-full border border-black/10 bg-white px-1.5 font-sans text-[11px] font-medium text-muted"
                >
                  {displayedProducts.length}
                </span>
              </div>

              {/* View All */}
              <Link
                href="/shop"
                onClick={closeSearch}
                className="group flex shrink-0 items-center gap-1.5 font-heading text-[10px] font-medium tracking-[0.045em] text-primary uppercase transition-colors hover:text-muted sm:gap-2 sm:text-xs"
              >
                View All
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Product Grid */}
            {displayedProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                {displayedProducts.map((product) => (
                  <ProductResult
                    key={product.id}
                    product={product}
                    onClose={closeSearch}
                  />
                ))}
              </div>
            ) : (
              /* ==========================================
                  EMPTY SEARCH STATE
              ========================================== */

              <div className="flex flex-col items-center justify-center rounded-[24px] border border-black/[0.07] bg-white/60 px-5 py-12 text-center sm:py-16">
                <div className="flex size-16 items-center justify-center rounded-full bg-surface">
                  <PackageSearch
                    size={30}
                    strokeWidth={1.35}
                    className="text-primary"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-heading text-lg font-medium tracking-tight text-primary normal-case sm:text-2xl">
                  No products found
                </h3>

                <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-muted">
                  Try another peptide name or strength.
                </p>

                <button
                  type="button"
                  onClick={clearSearch}
                  className="btn-primary mt-6"
                >
                  Clear Search
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* ==========================================
          SEARCH ANIMATIONS
      ========================================== */}

      <style jsx global>{`
        .evexia-search::backdrop {
          background: rgb(255 255 255 / 90%);
        }

        .evexia-search {
          scrollbar-width: thin;
          scrollbar-color: #c9c9c9 transparent;
        }

        .evexia-search::-webkit-scrollbar {
          width: 5px;
        }

        .evexia-search::-webkit-scrollbar-thumb {
          background: #c9c9c9;
          border-radius: 999px;
        }

        @media (prefers-reduced-motion: no-preference) {
          .evexia-search[open] {
            animation: evexia-search-open 0.45s cubic-bezier(0.22, 1, 0.36, 1)
              both;
          }

          .evexia-search[open] .evexia-search-input {
            animation: evexia-search-reveal 0.65s cubic-bezier(0.22, 1, 0.36, 1)
              0.08s both;
          }

          .evexia-search[open] .evexia-search-products {
            animation: evexia-search-reveal 0.75s cubic-bezier(0.22, 1, 0.36, 1)
              0.16s both;
          }

          @keyframes evexia-search-open {
            from {
              opacity: 0;
              transform: translateY(-24px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes evexia-search-reveal {
            from {
              opacity: 0;
              transform: translateY(22px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}</style>
    </dialog>
  );
}
