"use client";

import { useMemo, useState } from "react";
import {
  Search,
  X,
  RotateCcw,
  FlaskConical,
  SearchX,
  LayoutGrid,
} from "lucide-react";

import { products } from "@/data/products";
import type { Product } from "@/data/products";
import ProductCard from "../ProductCard";
import QuickView from "../QuickView";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

const catalog = products.filter((product) => product.active !== false);

const getProductPrice = (product: Product) => {
  const price = Number(product.variants?.[product.defaultVariant ?? 0]?.price);

  return Number.isFinite(price) ? price : null;
};

export default function ShopClient({
  initialSearch = "",
}: {
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("featured");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = catalog.filter((product) => {
      if (!term) return true;

      const searchableText = [
        product.name,
        product.slug,
        product.category,
        product.description,
        ...(product.variants ?? []).map((variant) => variant.label),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(term);
    });

    switch (sort) {
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));

      case "price-low":
        return result.sort(
          (a, b) =>
            (getProductPrice(a) ?? Infinity) - (getProductPrice(b) ?? Infinity)
        );

      case "price-high":
        return result.sort(
          (a, b) =>
            (getProductPrice(b) ?? -Infinity) -
            (getProductPrice(a) ?? -Infinity)
        );

      default:
        return result;
    }
  }, [search, sort]);

return (
  <main className="min-h-screen bg-white">
    {/* ==========================================
        PAGE HERO
    ========================================== */}

    <PageHero
      title="Research"
      highlight="Peptides"
      breadcrumb="Shop"
      description="Explore our collection of peptides for laboratory research."
    />

    {/* ==========================================
        SHOP COLLECTION
    ========================================== */}

    <section
      id="shop-products"
      aria-label="Shop products"
      className="relative px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* ==========================================
            FLOATING SEARCH & SORT PANEL
        ========================================== */}

        <div className="relative z-30 -mt-5 rounded-[22px] border border-black/[0.075] bg-white/95 p-3 shadow-[0_8px_35px_rgba(0,0,0,0.055)] backdrop-blur-xl sm:-mt-7 sm:rounded-[26px] sm:p-4 lg:-mt-9 lg:rounded-[28px] lg:p-5">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
            {/* ==========================================
                SEARCH INPUT
            ========================================== */}

            <div className="group/search relative w-full min-w-0 sm:flex-1 lg:max-w-[520px]">
              <label htmlFor="shop-search" className="sr-only">
                Search products
              </label>

              {/* Search Icon */}

              <span className="pointer-events-none absolute top-1/2 left-1.5 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-br from-[#454545] via-primary to-primary-dark text-white shadow-[0_3px_8px_rgba(0,0,0,0.1)] sm:size-10">
                <Search
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-[17px] sm:size-[19px]"
                />
              </span>

              {/* Input */}

              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search peptides..."
                autoComplete="off"
                className="h-12 w-full min-w-0 rounded-full border border-black/[0.08] bg-[#f6f6f6] pr-12 pl-[54px] font-sans text-base font-normal text-primary outline-none transition-all duration-300 placeholder:text-sm placeholder:text-muted hover:border-black/20 focus:border-primary/40 focus:bg-white focus:ring-4 focus:ring-black/[0.035] sm:h-[52px] sm:pl-[60px] sm:text-[15px] sm:placeholder:text-[15px] [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Clear Search */}

              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");

                    document.getElementById("shop-search")?.focus();
                  }}
                  aria-label="Clear search"
                  className="group/clear absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.06] bg-white text-muted transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <X
                    size={16}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover/clear:rotate-90"
                  />
                </button>
              )}
            </div>

            {/* ==========================================
                SORT OPTIONS
            ========================================== */}

            <div className="flex min-w-0 shrink-0 items-center gap-4">
              {/* Desktop Sort Label */}

              <span className="hidden shrink-0 font-heading text-[11px] font-medium tracking-[0.1em] text-muted uppercase lg:block">
                Sort By
              </span>

              <CustomSelect
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                placeholder="Sort products"
                className="w-full sm:w-[220px] sm:shrink-0 lg:w-[240px]"
                triggerClassName="h-12! rounded-full! border-black/10! bg-[#f6f6f6]! px-5! font-heading! text-[13px]! font-medium! text-primary! shadow-none! hover:border-primary/30! hover:bg-white! sm:h-[52px]!"
                options={[
                  {
                    value: "featured",
                    label: "Featured",
                  },
                  {
                    value: "name",
                    label: "Name A–Z",
                  },
                  {
                    value: "price-low",
                    label: "Price: Low to High",
                  },
                  {
                    value: "price-high",
                    label: "Price: High to Low",
                  },
                ]}
              />
            </div>
          </div>
        </div>

        {/* ==========================================
            COLLECTION INFORMATION
        ========================================== */}

        <div className="mt-8 mb-6 flex items-center justify-between gap-3 sm:mt-10 sm:mb-8">
          {/* Product Count */}

          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <LayoutGrid
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-[17px] shrink-0 text-primary sm:size-[19px]"
            />

            <p
              aria-live="polite"
              className="flex items-center gap-2 font-heading text-[13px] font-medium tracking-[-0.015em] text-primary sm:text-[15px]"
            >
              {search ? "Search Results" : "All Products"}

              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-black/[0.06] bg-[#f2f2f2] px-2 font-heading text-[11px] font-semibold text-primary tabular-nums sm:h-7 sm:min-w-7 sm:text-xs">
                {filteredProducts.length}
              </span>
            </p>
          </div>

          {/* Silver Divider */}

          <span
            aria-hidden="true"
            className="h-px min-w-0 flex-1 bg-linear-to-r from-black/10 to-transparent sm:mx-2"
          />

          {/* Reset Filters */}

          {(search || sort !== "featured") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSort("featured");
              }}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2 font-heading text-[11px] font-medium text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4 sm:text-xs"
            >
              <RotateCcw
                aria-hidden="true"
                strokeWidth={1.6}
                className="size-3.5 transition-transform duration-500 motion-safe:group-hover:-rotate-90"
              />
              Reset
            </button>
          )}
        </div>

        {/* ==========================================
            PRODUCT COLLECTION GRID
        ========================================== */}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 items-stretch gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-8 xl:gap-x-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="h-full min-w-0">
                <ProductCard
                  product={product}
                  onQuickView={setQuickViewProduct}
                />
              </div>
            ))}
          </div>
        ) : (
          /* ==========================================
              EMPTY SEARCH STATE
          ========================================== */

          <div className="relative isolate flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-black/[0.065] bg-[#f7f7f7] px-6 py-14 text-center sm:min-h-[420px] sm:rounded-[36px]">
            {/* Soft Silver Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background: `
                  radial-gradient(
                    ellipse 65% 85% at 50% 45%,
                    #ffffff 0%,
                    transparent 100%
                  )
                `,
              }}
            />

            {/* Search Visual */}

            <div className="relative mb-6 flex size-[104px] items-center justify-center sm:size-[120px]">
              {/* Outer Ring */}

              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-black/[0.05]"
              />

              {/* Inner Ring */}

              <span
                aria-hidden="true"
                className="absolute inset-2.5 rounded-full border border-black/[0.07]"
              />

              {/* Icon */}

              <span className="relative flex size-[68px] items-center justify-center rounded-full border border-black/[0.055] bg-linear-to-br from-white via-[#f6f6f6] to-[#dedede] shadow-[0_5px_18px_rgba(0,0,0,0.065),inset_0_2px_3px_rgba(255,255,255,0.95)] sm:size-20">
                <SearchX
                  aria-hidden="true"
                  strokeWidth={1.35}
                  className="size-7 text-primary sm:size-8"
                />
              </span>
            </div>

            {/* Empty State Heading */}

            <h2 className="font-heading text-[22px] leading-tight font-medium tracking-[-0.025em] text-primary sm:text-[28px]">
              No products found
            </h2>

            {/* Description */}

            <p className="mt-3 max-w-[350px] font-sans text-sm leading-[1.7] text-muted sm:text-[15px]">
              Try a different product name or strength, or explore our complete
              collection.
            </p>

            {/* Reset Search */}

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSort("featured");
              }}
              className="btn-primary mt-7"
            >
              <RotateCcw size={16} strokeWidth={1.7} aria-hidden="true" />
              View All Products
            </button>
          </div>
        )}

        {/* ==========================================
            RESEARCH DISCLAIMER
        ========================================== */}

        <aside
          aria-labelledby="shop-disclaimer-title"
          className="relative isolate mt-10 overflow-hidden rounded-[22px] border border-black/[0.065] px-5 py-5 sm:mt-14 sm:rounded-[26px] sm:px-7 sm:py-6 lg:mt-16 lg:px-8"
        >
          {/* Silver Background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background: `
                linear-gradient(
                  115deg,
                  #f5f5f5 0%,
                  #fafafa 45%,
                  #eeeeee 100%
                )
              `,
            }}
          />

          {/* Decorative Watermark */}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-3 -z-10 hidden -translate-y-1/2 font-heading text-[90px] leading-none font-light tracking-[0.025em] whitespace-nowrap text-black/[0.035] uppercase select-none lg:block"
          >
            EVEXIA
          </span>

          {/* Content */}

          <div className="relative flex items-start gap-4 sm:items-center sm:gap-5">
            {/* Research Icon */}

            <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-black/[0.065] bg-linear-to-br from-white via-[#f8f8f8] to-[#e2e2e2] shadow-[0_4px_12px_rgba(0,0,0,0.04),inset_0_2px_3px_rgba(255,255,255,0.95)] sm:size-[54px]">
              <FlaskConical
                aria-hidden="true"
                strokeWidth={1.45}
                className="size-[21px] text-primary sm:size-[25px]"
              />
            </span>

            {/* Disclaimer Text */}

            <div className="min-w-0">
              <h2
                id="shop-disclaimer-title"
                className="font-heading text-[13px] font-semibold tracking-[0.055em] text-primary uppercase sm:text-sm"
              >
                Research Use Only
              </h2>

              <p className="mt-1.5 max-w-3xl font-sans text-xs leading-[1.7] text-muted sm:text-sm lg:text-[15px]">
                All EVEXIA products are intended exclusively for scientific and
                laboratory research. Not for human or veterinary use.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>

    {/* ==========================================
        QUICK VIEW MODAL
    ========================================== */}

    {quickViewProduct && (
      <QuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    )}
  </main>
);
}
