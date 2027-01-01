import PageHero from "@/components/PageHero";

import {
  CalendarDays,
  ArrowUpRight,
  ArrowUp,
  ChevronDown,
  List,
  FileText,
} from "lucide-react";

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

/* ==========================================
   TABLE OF CONTENTS
========================================== */

function TableOfContents({ sections }: { sections: LegalSection[] }) {
  return (
    <nav aria-label="Table of contents" className="space-y-1">
      {sections.map((section, index) => (
        <a
          key={index}
          href={`#policy-section-${index}`}
          className="group flex items-start gap-3 rounded-[13px] px-3 py-3 transition-all duration-300 hover:bg-white hover:shadow-[0_3px_12px_rgba(0,0,0,0.045)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {/* Section Number */}

          <span className="mt-0.5 shrink-0 font-heading text-[11px] font-medium tracking-[0.04em] text-muted transition-colors duration-300 group-hover:text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Section Title */}

          <span className="min-w-0 flex-1 font-sans text-[14px] leading-[1.5] font-medium text-muted transition-colors duration-300 group-hover:text-primary">
            {section.title}
          </span>

          {/* Navigation Arrow */}

          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={1.6}
            className="mt-0.5 size-4 shrink-0 -translate-x-1 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          />
        </a>
      ))}
    </nav>
  );
}

/* ==========================================
   LEGAL PAGE
========================================== */

export default function LegalPage({
  title,
  sections,
  lastUpdated,
}: {
  title: string;
  sections: LegalSection[];
  lastUpdated?: string;
}) {
  return (
    <main id="policy-top" className="min-h-screen bg-white">
      {/* ==========================================
          PAGE HERO
      ========================================== */}

      <PageHero breadcrumb={title} title={title} isPolicy />

      {/* ==========================================
          LEGAL CONTENT
      ========================================== */}

      <div className="relative isolate px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Soft Silver Background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[450px] bg-linear-to-b from-[#f7f7f7] to-white"
        />

        <div className="mx-auto grid w-full max-w-[1200px] items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-14">
          {/* ==========================================
              DESKTOP STICKY SIDEBAR
          ========================================== */}

          <aside className="hidden min-w-0 lg:sticky lg:top-[calc(var(--header-offset,100px)+20px)] lg:block">
            <div className="relative isolate overflow-hidden rounded-[26px] border border-black/[0.075] bg-[#f5f5f5] p-3.5 shadow-[0_5px_25px_rgba(0,0,0,0.035)]">
              {/* Silver Surface */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-[#fafafa] via-[#f5f5f5] to-[#eeeeee]"
              />

              {/* Sidebar Header */}

              <div className="mb-3 flex items-center gap-3 border-b border-black/[0.08] px-3 pt-2 pb-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#454545] via-primary to-primary-dark shadow-[0_3px_9px_rgba(0,0,0,0.12)]">
                  <List
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-5 text-white"
                  />
                </span>

                <div>
                  <h2 className="font-heading text-[15px] font-semibold tracking-[-0.025em] text-primary">
                    On This Page
                  </h2>

                  <p className="mt-0.5 font-sans text-xs text-muted">
                    {sections.length}{" "}
                    {sections.length === 1 ? "section" : "sections"}
                  </p>
                </div>
              </div>

              {/* Scrollable Navigation */}

              <div className="max-h-[calc(100dvh-330px)] overflow-y-auto overscroll-contain pr-1 [scrollbar-width:thin]">
                <TableOfContents sections={sections} />
              </div>

              {/* Back to Top */}

              <div className="mt-3 border-t border-black/[0.08] px-3 pt-4 pb-1">
                <a
                  href="#policy-top"
                  className="group inline-flex items-center gap-2 font-heading text-[11px] font-semibold tracking-[0.065em] text-primary uppercase transition-colors duration-300 hover:text-muted"
                >
                  <ArrowUp
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
                  />
                  Back to Top
                </a>
              </div>
            </div>
          </aside>

          {/* ==========================================
              MOBILE TABLE OF CONTENTS
          ========================================== */}

          <details className="group/contents overflow-hidden rounded-[20px] border border-black/[0.075] bg-[#f5f5f5] shadow-[0_3px_16px_rgba(0,0,0,0.03)] lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 select-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <List size={17} strokeWidth={1.6} aria-hidden="true" />
                </span>

                <span className="font-heading text-sm font-semibold tracking-[-0.015em] text-primary">
                  Table of Contents
                </span>

                <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-black/[0.06] bg-white px-2 font-heading text-[10px] font-semibold text-primary">
                  {sections.length}
                </span>
              </span>

              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.6}
                className="size-[18px] shrink-0 text-primary transition-transform duration-300 group-open/contents:rotate-180"
              />
            </summary>

            <div className="mx-3 border-t border-black/[0.08] py-3">
              <TableOfContents sections={sections} />
            </div>
          </details>

          {/* ==========================================
              MAIN POLICY DOCUMENT
          ========================================== */}

          <article className="relative min-w-0 overflow-hidden rounded-[24px] border border-black/[0.075] bg-white shadow-[0_6px_35px_rgba(0,0,0,0.035)] sm:rounded-[30px]">
            {/* ==========================================
                DOCUMENT HEADER
            ========================================== */}

            <header className="relative isolate flex flex-wrap items-center justify-between gap-4 overflow-hidden border-b border-black/[0.075] px-5 py-5 sm:px-8 sm:py-6 lg:px-10">
              {/* Silver Background */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#f7f7f7] via-white to-[#f5f5f5]"
              />

              {/* Document Identity */}

              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/[0.055] bg-linear-to-br from-white via-[#f6f6f6] to-[#e1e1e1] shadow-[0_3px_8px_rgba(0,0,0,0.04)] sm:size-11">
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-[19px] text-primary sm:size-[21px]"
                  />
                </span>

                <div>
                  <span className="mt-0.5 block font-heading text-[13px] font-semibold tracking-[-0.015em] text-primary sm:text-sm">
                    Legal Documentation
                  </span>
                </div>
              </div>

              {/* Last Updated */}

              {lastUpdated && (
                <div className="inline-flex items-center gap-2 rounded-full border border-black/[0.07] bg-white/90 px-3.5 py-2.5 shadow-[0_2px_6px_rgba(0,0,0,0.025)]">
                  <CalendarDays
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-muted"
                  />

                  <p className="font-sans text-[11px] text-muted sm:text-xs">
                    Last updated{" "}
                    <span className="font-semibold text-primary">
                      {lastUpdated}
                    </span>
                  </p>
                </div>
              )}
            </header>

            {/* ==========================================
                POLICY SECTIONS
            ========================================== */}

            <div className="divide-y divide-black/[0.075] px-5 sm:px-8 lg:px-10">
              {sections.map((section, index) => (
                <section
                  key={`${section.title}-${index}`}
                  id={`policy-section-${index}`}
                  aria-labelledby={`policy-heading-${index}`}
                  className="group/section scroll-mt-[calc(var(--header-offset,100px)+24px)] py-7 sm:py-9 lg:py-10"
                >
                  {/* ==========================================
                      SECTION HEADING
                  ========================================== */}

                  <div className="flex items-start gap-3.5 sm:gap-5">
                    {/* Section Number */}

                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/[0.07] bg-linear-to-br from-white via-[#f7f7f7] to-[#e7e7e7] font-heading text-xs font-medium tracking-[-0.025em] text-primary shadow-[0_2px_6px_rgba(0,0,0,0.035)] transition-all duration-500 group-hover/section:border-primary/25 sm:size-11 sm:text-sm"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Title */}

                    <h2
                      id={`policy-heading-${index}`}
                      className="min-w-0 pt-1 font-heading text-[19px] leading-[1.3] font-semibold tracking-[-0.025em] text-primary normal-case [overflow-wrap:anywhere] sm:pt-1.5 sm:text-[23px] lg:text-[25px]"
                    >
                      {section.title}
                    </h2>
                  </div>

                  {/* ==========================================
                      SECTION CONTENT
                  ========================================== */}

                  <div className="mt-4 space-y-4 sm:mt-5 sm:pl-16">
                    {/* Paragraphs */}

                    {section.paragraphs?.map((paragraph, i) => (
                      <p
                        key={i}
                        className="font-sans text-[14px] leading-[1.85] font-normal text-[#555555] [overflow-wrap:anywhere] sm:text-[15px] lg:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {/* Policy List */}

                    {Boolean(section.items?.length) && (
                      <ul className="space-y-3.5 py-1">
                        {section.items?.map((item, i) => (
                          <li key={i} className="flex items-start gap-3.5">
                            {/* Diamond Bullet */}

                            <span
                              aria-hidden="true"
                              className="relative mt-[9px] flex size-2.5 shrink-0 items-center justify-center sm:mt-[10px]"
                            >
                              <span className="absolute inset-0 rotate-45 rounded-[1px] border border-black/15" />

                              <span className="size-1 rotate-45 bg-primary" />
                            </span>

                            {/* List Content */}

                            <span className="min-w-0 font-sans text-[14px] leading-[1.8] font-normal text-[#555555] [overflow-wrap:anywhere] sm:text-[15px] lg:text-base">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>

            {/* ==========================================
                DOCUMENT FOOTER
            ========================================== */}

            <footer className="relative isolate flex items-center justify-between gap-4 overflow-hidden border-t border-black/[0.075] bg-[#f7f7f7] px-5 py-5 sm:px-8 sm:py-6 lg:px-10">
              {/* Brand */}

              <div className="flex items-center gap-3">
                <span className="font-heading text-sm font-medium tracking-[0.18em] text-primary uppercase sm:text-base">
                  EVEXIA
                </span>

                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-black/15 sm:block"
                />

                <span className="hidden font-sans text-xs text-muted sm:block">
                  Research Use Only
                </span>
              </div>

              {/* Back to Top Button */}

              <a
                href="#policy-top"
                className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-black/10 bg-white py-1.5 pr-1.5 pl-4 font-heading text-[10px] font-semibold tracking-[0.035em] text-primary uppercase transition-all duration-300 hover:border-primary/30 hover:shadow-sm sm:text-[11px]"
              >
                Back to Top
                <span className="flex size-8 items-center justify-center rounded-full bg-primary text-white">
                  <ArrowUp
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </footer>
          </article>
        </div>
      </div>
    </main>
  );
}
