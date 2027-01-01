"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Search,
  X,
  ArrowUpRight,
  FileCheck2,
  FileSearch,
  FlaskConical,
  CalendarDays,
  Microscope,
  Fingerprint,
  RotateCcw,
  Files,
} from "lucide-react";
import { ChevronDown, FileText } from "lucide-react";

import { products } from "@/data/products";
import CustomSelect from "../CustomSelect";
import PageHero from "../PageHero";

const catalog = products
  .filter((product) => product.active !== false)
  .flatMap((product, productIndex) =>
    (product.variants?.length ? product.variants : [null]).map(
      (variant, variantIndex) => {
        // Demonstration values for UI development only.
        const purity = ["99.2%", "99.5%", "99.7%", "99.4%"][productIndex % 4];

        const labeledContent = "100.0%";

        return {
          key: `${product.slug}-${variant?.id ?? variantIndex}`,
          product,
          variant,

          record: {
            lot: `DEMO-${String(productIndex + 1).padStart(3, "0")}-${variantIndex + 1}`,
            purity,
            labeledContent,
            testDate: "Dec 01, 2026",
            laboratory: "Sample Laboratory",
            demo: true,
            pdfUrl: "/coa/sample-coa.pdf",

            results: [
              {
                label: "HPLC Purity",
                value: purity,
              },
              {
                label: "Labeled Content",
                value: labeledContent,
              },
            ],
          },
        };
      }
    )
  );

const categories = [
  ...new Set(
    catalog
      .map(({ product }) => product.category)
      .filter((category): category is string => Boolean(category))
  ),
];

function CertificateCard({ item }: { item: (typeof catalog)[number] }) {
  const { product, variant, record } = item;

  const productImage = variant?.image || product.image;
  const productUrl = `/products/${product.slug}`;

  return (
    <article className="group @container relative isolate flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-black/[0.085] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.035)] transition-[border-color,box-shadow] duration-500 hover:border-black/20 hover:shadow-[0_14px_40px_rgba(0,0,0,0.075)] sm:rounded-[30px]">
      {/* ==========================================
          CERTIFICATE HEADER
      ========================================== */}

      <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/[0.065] bg-linear-to-br from-white via-[#f6f6f6] to-[#e2e2e2] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <FileCheck2
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-[18px] text-primary"
            />
          </span>

          <span className="font-heading text-[10px] font-medium tracking-[0.1em] text-primary uppercase sm:text-[11px]">
            Certificate of Analysis
          </span>
        </div>

        {/* Sample Badge */}

        {record.demo && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/[0.07] bg-[#f4f4f4] px-3 py-1.5 font-heading text-[9px] font-semibold tracking-[0.055em] text-muted uppercase sm:text-[10px]">
            <span className="size-1.5 rounded-full bg-[#909090]" />
            Sample
          </span>
        )}
      </div>

      {/* ==========================================
          PRODUCT SHOWCASE
      ========================================== */}

      <div className="mx-3 flex items-center gap-4 rounded-[19px] border border-black/[0.045] bg-linear-to-br from-[#fafafa] via-[#f5f5f5] to-[#eeeeee] p-3 sm:mx-4 sm:gap-5 sm:rounded-[23px] sm:p-4">
        {/* Product Image */}

        <Link
          href={productUrl}
          aria-label={`View ${product.name}`}
          className="group/image relative isolate flex size-[92px] shrink-0 items-center justify-center overflow-hidden rounded-[15px] border border-white/80 bg-white/75 @[420px]:size-[115px] @[520px]:size-[130px]"
        >
          {productImage ? (
            <Image
              src={productImage}
              alt={`${product.name} ${variant?.label || ""}`}
              fill
              sizes="135px"
              className="object-cover mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/image:scale-110"
            />
          ) : (
            <FlaskConical
              size={32}
              strokeWidth={1.3}
              aria-hidden="true"
              className="text-primary/40"
            />
          )}
        </Link>

        {/* Product Identity */}

        <div className="min-w-0 flex-1">
          <span className="block font-heading text-[9px] font-medium tracking-[0.12em] text-muted uppercase @[420px]:text-[10px]">
            {product.category || "Research Peptides"}
          </span>

          <Link
            href={productUrl}
            className="mt-2 block w-fit max-w-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <h3 className="line-clamp-2 font-heading text-[clamp(1.125rem,5cqw,1.625rem)] leading-[1.15] font-medium tracking-[-0.035em] text-primary normal-case transition-colors duration-300 [overflow-wrap:anywhere] hover:text-muted">
              {product.name}
            </h3>
          </Link>

          {/* Strength */}

          {variant?.label && (
            <span className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-black/[0.06] bg-white px-3 py-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.025)]">
              <span
                aria-hidden="true"
                className="size-[5px] shrink-0 rotate-45 rounded-[0.5px] bg-primary"
              />

              <span className="truncate font-heading text-[10px] leading-none font-semibold tracking-[0.04em] text-primary uppercase @[420px]:text-[11px]">
                {variant.label}
              </span>
            </span>
          )}
        </div>

        {/* Product Navigation */}

        <Link
          href={productUrl}
          aria-label={`View ${product.name} product`}
          className="group/link hidden size-11 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-white text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white @[420px]:flex"
        >
          <ArrowUpRight
            size={20}
            strokeWidth={1.6}
            aria-hidden="true"
            className="transition-transform duration-300 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
          />
        </Link>
      </div>

      {/* ==========================================
          ANALYTICAL RESULTS
      ========================================== */}

      <div className="px-5 pt-6 pb-5 sm:px-6 sm:pt-7 sm:pb-6">
        {/* Purity & Labeled Content */}

        <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
          {/* HPLC Purity */}

          <div className="min-w-0">
            <span className="block font-heading text-[clamp(1.875rem,8.5cqw,2.875rem)] leading-none font-semibold tracking-[-0.055em] text-primary tabular-nums">
              {record.purity}
            </span>

            <span className="mt-2 block font-sans text-xs leading-tight text-muted @[420px]:text-[14px]">
              HPLC purity
            </span>
          </div>

          {/* Silver Divider */}

          <span
            aria-hidden="true"
            className="h-12 w-px bg-linear-to-b from-transparent via-black/15 to-transparent"
          />

          {/* Labeled Content */}

          <div className="min-w-0 text-right">
            <span className="block font-heading text-[clamp(1.375rem,6cqw,2rem)] leading-none font-semibold tracking-[-0.045em] text-[#484848] tabular-nums">
              {record.labeledContent}
            </span>

            <span className="mt-2 block font-sans text-xs leading-tight text-muted @[420px]:text-[14px]">
              of labeled content
            </span>
          </div>
        </div>

        {/* ==========================================
            LOT & TEST DATE
        ========================================== */}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {/* Lot Number */}

          <div className="flex items-center gap-1.5">
            <span className="font-sans text-xs text-muted @[420px]:text-sm">
              Lot
            </span>

            <span className="font-heading text-xs font-semibold tracking-[-0.015em] text-primary @[420px]:text-sm">
              {record.lot}
            </span>
          </div>

          {/* Testing Date */}

          <div className="flex items-center gap-1.5">
            <span className="font-sans text-xs text-muted @[420px]:text-sm">
              Tested
            </span>

            <span className="font-heading text-xs font-medium tracking-[-0.015em] text-primary @[420px]:text-sm">
              {record.testDate}
            </span>
          </div>
        </div>

        {/* ==========================================
            EXPANDABLE CERTIFICATE RESULTS
        ========================================== */}

        <details className="group/results mt-5 overflow-hidden rounded-[17px] border border-black/[0.07] bg-[#f6f6f6] transition-colors duration-300 open:border-black/15 open:bg-[#fafafa]">
          <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-3 px-3.5 py-3 transition-colors duration-300 outline-none select-none hover:bg-black/[0.025] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset sm:px-4 [&::-webkit-details-marker]:hidden">
            {/* Result Count */}

            <span className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-black/[0.055] bg-white text-primary shadow-[0_2px_6px_rgba(0,0,0,0.035)] transition-colors duration-300 group-open/results:border-primary group-open/results:bg-primary group-open/results:text-white">
                <FileText size={16} strokeWidth={1.6} aria-hidden="true" />
              </span>

              <span className="font-heading text-[11px] leading-snug font-semibold tracking-[-0.015em] text-primary @[420px]:text-[13px]">
                {record.results.length}{" "}
                {record.results.length === 1 ? "result" : "results"} on this
                certificate
              </span>
            </span>

            {/* Expand Icon */}

            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.7}
              className="size-[17px] shrink-0 text-primary transition-transform duration-300 group-open/results:rotate-180"
            />
          </summary>

          {/* Expanded Details */}

          <div className="px-4 pb-4">
            <div className="border-t border-black/[0.08]">
              {/* Result Labels */}

              <div className="flex items-center justify-between gap-3 pt-4 pb-2">
                <span className="font-heading text-[9px] font-medium tracking-[0.12em] text-muted uppercase">
                  Analysis
                </span>

                <span className="font-heading text-[9px] font-medium tracking-[0.12em] text-muted uppercase">
                  Result
                </span>
              </div>

              {/* Individual Analytical Results */}

              <dl className="divide-y divide-black/[0.065]">
                {record.results.map((result) => (
                  <div
                    key={result.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <dt className="font-sans text-xs text-muted sm:text-[13px]">
                      {result.label}
                    </dt>

                    <dd className="text-right font-heading text-xs font-semibold text-primary tabular-nums sm:text-[13px]">
                      {result.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Laboratory Information */}

              <div className="mt-2 flex items-center gap-3 rounded-xl border border-black/[0.055] bg-white p-3">
                <Microscope
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-5 shrink-0 text-primary"
                />

                <div className="min-w-0">
                  <p className="font-sans text-[10px] leading-tight text-muted">
                    Testing Laboratory
                  </p>

                  <p className="mt-1 font-heading text-xs font-medium text-primary">
                    {record.laboratory}
                  </p>
                </div>
              </div>

              {record.demo && (
                <p className="mt-3 font-sans text-[11px] leading-relaxed text-muted">
                  Illustrative results for demonstration only.
                </p>
              )}
            </div>
          </div>
        </details>
      </div>

      {/* ==========================================
          PERFORATED DIVIDER
      ========================================== */}

      <div className="relative mt-auto flex h-4 w-full items-center">
        {/* Left Recess */}

        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-[9px] z-10 size-[18px] -translate-y-1/2 rounded-full border border-black/[0.09] bg-[#f7f7f7]"
        />

        {/* Dashed Line */}

        <div
          aria-hidden="true"
          className="mx-4 h-px flex-1"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                to right,
                rgba(0,0,0,0.17) 0px,
                rgba(0,0,0,0.17) 5px,
                transparent 5px,
                transparent 10px
              )
            `,
          }}
        />

        {/* Right Recess */}

        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-[9px] z-10 size-[18px] -translate-y-1/2 rounded-full border border-black/[0.09] bg-[#f7f7f7]"
        />
      </div>

      {/* ==========================================
          CERTIFICATE FOOTER
      ========================================== */}

      <div className="flex items-center justify-between gap-3 px-5 pt-3 pb-5 sm:px-6 sm:pb-6">
        {/* Laboratory */}

        <div className="flex min-w-0 items-center gap-2.5">
          <Microscope
            aria-hidden="true"
            strokeWidth={1.4}
            className="size-6 shrink-0 text-muted"
          />

          <div className="min-w-0">
            <span className="block font-heading text-[9px] font-medium tracking-[0.1em] text-muted uppercase">
              Laboratory
            </span>

            <span className="mt-1 block truncate font-heading text-[11px] font-semibold text-primary @[420px]:text-[13px]">
              {record.laboratory}
            </span>
          </div>
        </div>

        {/* Product Button */}

        <Link
          href={productUrl}
          className="btn-primary h-11! shrink-0 gap-2! px-4! text-[10px]! @[420px]:h-12! @[420px]:px-6! @[420px]:text-[11px]!"
        >
          View Product
          <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function CoALibrary({
  initialQuery = "",
}: {
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();

    return catalog.filter(({ product, variant, record }) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesQuery = [
        product.name,
        product.category,
        variant?.label,
        record.lot,
        record.laboratory,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <main className="min-h-screen bg-[#f7f7f7]">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero
        title="Lab"
        highlight="Reports"
        breadcrumb="Certificates of Analysis"
        description="Explore sample certificates by product or batch number."
      />

      {/* ==========================================
          CERTIFICATE LIBRARY
      ========================================== */}

      <section
        aria-labelledby="coa-library-heading"
        className="relative px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20"
      >
        <div className="relative mx-auto max-w-7xl">
          <h2 id="coa-library-heading" className="sr-only">
            Certificate Library
          </h2>

          {/* ==========================================
              FLOATING SEARCH PANEL
          ========================================== */}

          <div className="relative z-30 -mt-5 rounded-[22px] border border-black/[0.075] bg-white/95 p-3 shadow-[0_8px_35px_rgba(0,0,0,0.055)] backdrop-blur-xl sm:-mt-7 sm:rounded-[26px] sm:p-4 lg:-mt-9 lg:rounded-[28px] lg:p-5">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
              {/* Search Input */}

              <div className="relative w-full min-w-0 sm:flex-1 lg:max-w-[520px]">
                <label htmlFor="coa-search" className="sr-only">
                  Search certificates
                </label>

                {/* Search Icon */}

                <span className="pointer-events-none absolute top-1/2 left-1.5 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-linear-to-br from-[#454545] via-primary to-primary-dark text-white shadow-[0_3px_8px_rgba(0,0,0,0.1)] sm:size-10">
                  <Search
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-[17px] sm:size-[19px]"
                  />
                </span>

                <input
                  id="coa-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search product or batch number..."
                  autoComplete="off"
                  className="h-12 w-full min-w-0 rounded-full border border-black/[0.08] bg-[#f6f6f6] pr-11 pl-[54px] font-sans text-base text-primary outline-none transition-all duration-300 placeholder:text-[13px] placeholder:text-muted hover:border-black/20 focus:border-primary/40 focus:bg-white focus:ring-4 focus:ring-black/[0.035] sm:h-[52px] sm:pl-[60px] sm:text-[15px] sm:placeholder:text-[15px] [&::-webkit-search-cancel-button]:hidden"
                />

                {/* Clear Search */}

                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      document.getElementById("coa-search")?.focus();
                    }}
                    aria-label="Clear search"
                    className="group absolute top-1/2 right-2.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.07] bg-white text-muted transition-all duration-300 hover:bg-primary hover:text-white"
                  >
                    <X
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="transition-transform duration-300 motion-safe:group-hover:rotate-90"
                    />
                  </button>
                )}
              </div>

              {/* Category Filter */}

              <div className="flex min-w-0 shrink-0 items-center gap-4">
                <span className="hidden font-heading text-[11px] font-medium tracking-[0.1em] text-muted uppercase lg:block">
                  Filter By
                </span>

                <CustomSelect
                  id="coa-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  placeholder="All Categories"
                  className="w-full sm:w-[240px]"
                  triggerClassName="h-12! rounded-full! border-black/10! bg-[#f6f6f6]! px-5! font-heading! text-[13px]! font-medium! text-primary! shadow-none! hover:border-primary/30! hover:bg-white! sm:h-[52px]!"
                  options={[
                    {
                      value: "all",
                      label: "All Categories",
                    },
                    ...categories.map((name) => ({
                      value: name,
                      label: name,
                    })),
                  ]}
                />
              </div>
            </div>
          </div>

          {/* ==========================================
              LIBRARY INFORMATION
          ========================================== */}

          <div className="mt-8 mb-6 flex items-center justify-between gap-3 sm:mt-10 sm:mb-8">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <Files
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-[18px] shrink-0 text-primary sm:size-5"
              />

              <p
                aria-live="polite"
                className="flex items-center gap-2 font-heading text-[13px] font-medium tracking-[-0.015em] text-primary sm:text-[15px]"
              >
                {query ? "Search Results" : "Sample Reports"}

                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border border-black/[0.065] bg-white px-2 font-heading text-[11px] font-semibold text-primary tabular-nums sm:h-7 sm:min-w-7 sm:text-xs">
                  {filtered.length}
                </span>
              </p>
            </div>

            {/* Divider */}

            <span
              aria-hidden="true"
              className="h-px min-w-0 flex-1 bg-linear-to-r from-black/10 to-transparent sm:mx-2"
            />

            {/* Reset Filters */}

            {(query || category !== "all") && (
              <button
                type="button"
                onClick={clearFilters}
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-2 font-heading text-[11px] font-medium text-primary transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white sm:px-4 sm:text-xs"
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
              CERTIFICATE GRID
          ========================================== */}

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-3 lg:gap-6 xl:gap-7">
              {filtered.map((item) => (
                <CertificateCard key={item.key} item={item} />
              ))}
            </div>
          ) : (
            /* ==========================================
                EMPTY STATE
            ========================================== */

            <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[28px] border border-black/[0.065] bg-white px-6 py-14 text-center">
              <div className="relative mb-6 flex size-[110px] items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-black/[0.05]" />

                <span className="absolute inset-2.5 rounded-full border border-black/[0.07]" />

                <span className="relative flex size-[72px] items-center justify-center rounded-full border border-black/[0.055] bg-linear-to-br from-white via-[#f6f6f6] to-[#dedede] shadow-[0_5px_18px_rgba(0,0,0,0.065)]">
                  <FileSearch
                    aria-hidden="true"
                    strokeWidth={1.35}
                    className="size-8 text-primary"
                  />
                </span>
              </div>

              <h3 className="font-heading text-[22px] leading-tight font-medium tracking-[-0.025em] text-primary sm:text-[28px]">
                No reports found
              </h3>

              <p className="mt-3 max-w-[340px] font-sans text-sm leading-[1.7] text-muted sm:text-[15px]">
                Check your product name or batch number and try again.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="btn-primary mt-7"
              >
                <RotateCcw size={16} strokeWidth={1.7} aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          )}

          {/* ==========================================
              DOCUMENTATION NOTICE
          ========================================== */}

          <aside className="relative isolate mt-10 overflow-hidden rounded-[26px] bg-primary px-5 py-7 text-white sm:mt-14 sm:rounded-[32px] sm:px-8 sm:py-8 lg:mt-16 lg:px-10 lg:py-10">
            {/* Graphite Background */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-20"
              style={{
                background: `
                  linear-gradient(
                    115deg,
                    #101010 0%,
                    #242424 55%,
                    #151515 100%
                  )
                `,
              }}
            />

            {/* Decorative Crystal */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-12 -z-10 hidden aspect-square w-[290px] opacity-15 sm:block"
            >
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="290px"
                className="object-contain"
              />
            </div>

            {/* EVEXIA Watermark */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 left-[30%] -z-10 hidden font-heading text-[120px] leading-none font-light tracking-[0.04em] text-white/[0.035] uppercase select-none lg:block"
            >
              EVEXIA
            </span>

            {/* Notice Content */}

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Silver Icon */}

                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.075] backdrop-blur-md sm:size-[58px]">
                  <FileCheck2
                    aria-hidden="true"
                    strokeWidth={1.4}
                    className="size-6 text-white sm:size-7"
                  />
                </span>

                {/* Text */}

                <div className="min-w-0">
                  <h3 className="font-heading text-lg leading-tight font-medium tracking-[-0.02em] text-white sm:text-[23px]">
                    Research Documentation
                  </h3>

                  <p className="mt-2.5 max-w-[680px] font-sans text-[13px] leading-[1.75] text-white/70 sm:text-[15px]">
                    These sample reports are for demonstration only and do not
                    represent actual laboratory results. Contact us for
                    documentation matching your product and batch.
                  </p>
                </div>
              </div>

              {/* Contact Button */}

              <Link
                href="/contact"
                className="group inline-flex h-12 w-fit shrink-0 items-center justify-center gap-3 self-center rounded-full border border-white/25 bg-white px-7 font-heading text-[11px] font-semibold tracking-[0.045em] whitespace-nowrap text-primary uppercase transition-all duration-300 hover:bg-[#dedede] sm:self-start lg:h-[52px] lg:self-center lg:px-8 lg:text-xs"
              >
                Contact Us
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.6}
                  className="size-[18px] transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
