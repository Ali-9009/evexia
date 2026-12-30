"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { useId } from "react";

import {
  ArrowUpRight,
  FileText,
  FlaskConical,
  Microscope,
  ScanLine,
} from "lucide-react";

import { products } from "@/data/products";

/* ==========================================
   EVEXIA REPORT DATA
========================================== */

const reports = products
  .filter((product) => product.active !== false)
  .flatMap((product) =>
    product.variants.map((variant, index) => ({
      id: `${product.slug}-${index}`,
      name: product.name,
      slug: product.slug,
      strength: (variant.strength || variant.label).replace(
        /(\d)\s*mg\b/gi,
        "$1 MG"
      ),
      certificateCount: product.certificates?.length ?? 0,
    }))
  );

type Report = (typeof reports)[number];

/* ==========================================
   ILLUSTRATIVE CHROMATOGRAMS
========================================== */

const chromatograms = [
  "M0 68 L15 68 L20 67 L25 69 L35 68 L48 68 L54 65 L60 68 L82 68 L95 67 L105 68 L120 68 C135 68 138 12 147 8 C157 8 158 68 170 68 L185 68 L190 66 L196 68 L240 68",

  "M0 68 L18 68 L24 66 L30 68 L47 68 L58 67 L65 68 L82 68 C92 68 94 53 100 53 C106 53 108 68 115 68 L132 68 C142 68 146 8 155 8 C165 8 165 68 178 68 L200 68 L208 66 L215 68 L240 68",

  "M0 68 L20 68 L27 65 L34 68 L52 68 L70 68 C80 68 83 56 90 56 C98 56 99 68 110 68 L135 68 C145 68 148 14 158 10 C167 10 170 68 182 68 L198 68 L207 67 L215 68 L240 68",

  "M0 68 L12 68 L22 66 L30 68 L48 68 L59 67 L67 68 L94 68 C104 68 107 48 114 48 C121 48 123 68 130 68 L145 68 C154 68 158 7 167 7 C176 7 179 68 191 68 L212 68 L220 66 L225 68 L240 68",
];

/* ==========================================
   MOLECULAR BACKGROUND
========================================== */

function Molecule({ className = "" }: { className?: string }) {
  const atoms = [
    [65, 105],
    [115, 76],
    [165, 105],
    [165, 163],
    [115, 192],
    [65, 163],
    [215, 76],
    [265, 105],
    [265, 163],
    [315, 192],
    [365, 163],
    [365, 105],
    [315, 76],
    [215, 18],
    [315, 18],
    [115, 242],
    [25, 82],
    [405, 82],
    [405, 186],
    [215, 192],
    [215, 250],
  ];

  const highlightedAtoms = [1, 6, 9, 15];

  return (
    <svg
      viewBox="0 0 440 280"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Background Molecular Structure */}
      <g
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.22"
      >
        <path d="M315 18 365 -11 415 18V76L365 105" />

        <path d="M365 163 415 192V250L365 279 315 250V192" />

        <path d="M65 163 15 192V250L65 279 115 250" />

        <path d="M115 76V18L65 -11 15 18V76" />

        <path d="M215 250 265 279 315 250" />
      </g>

      {/* Secondary Atoms */}
      {[
        [415, 18],
        [415, 76],
        [415, 250],
        [315, 250],
        [15, 192],
        [15, 250],
        [115, 18],
        [15, 18],
      ].map(([x, y], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r="3"
          fill="currentColor"
          opacity="0.3"
        />
      ))}

      {/* Main Molecular Bonds */}
      <g
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      >
        {/* Left Hexagon */}
        <path d="M65 105 115 76 165 105V163L115 192 65 163Z" />

        {/* Central Hexagon */}
        <path d="M165 105 215 76 265 105V163L215 192 165 163" />

        {/* Right Hexagon */}
        <path d="M265 105 315 76 365 105V163L315 192 265 163Z" />

        {/* Upper Bonds */}
        <path d="M215 76V18M315 76V18" />

        {/* Lower Bonds */}
        <path d="M115 192V242M215 192V250" />

        {/* Outer Bonds */}
        <path d="M65 105 25 82M365 105 405 82M365 163 405 186" />
      </g>

      {/* Double Molecular Bonds */}
      <g
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.55"
      >
        <path d="M79 110 115 89" />
        <path d="M153 113V155" />
        <path d="M79 158 115 179" />

        <path d="M179 109 215 88" />
        <path d="M179 159 215 180" />

        <path d="M279 110 315 89" />
        <path d="M353 113V155" />
        <path d="M279 158 315 179" />

        <path d="M224 65V29" />
        <path d="M224 203V239" />
      </g>

      {/* Animated Energy Bonds */}
      <g
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="12 240"
        opacity="0.85"
      >
        <path
          d="M65 105 115 76 165 105 215 76 265 105 315 76 365 105"
          className="evexia-bond-forward"
        />

        <path
          d="M65 163 115 192 165 163 215 192 265 163 315 192 365 163"
          className="evexia-bond-reverse"
        />
      </g>

      {/* Molecular Atoms */}
      {atoms.map(([x, y], index) => {
        const highlighted = highlightedAtoms.includes(index);

        const radius = highlighted ? 8 : index % 3 === 0 ? 6 : 4.5;

        return (
          <g key={index}>
            {/* Animated Outer Halo */}
            {highlighted && (
              <circle
                cx={x}
                cy={y}
                r={radius + 5}
                stroke="currentColor"
                strokeWidth="0.8"
                opacity="0.3"
                className="evexia-atom-pulse"
                style={{
                  animationDelay: `${index * -0.45}s`,
                }}
              />
            )}

            {/* Outer Atom */}
            <circle
              cx={x}
              cy={y}
              r={radius}
              fill="var(--color-primary, #181818)"
              stroke="currentColor"
              strokeWidth={highlighted ? 1.6 : 1.2}
            />

            {/* Inner Core */}
            <circle
              cx={x}
              cy={y}
              r={highlighted ? 3.5 : 1.8}
              fill="currentColor"
              opacity={highlighted ? 1 : 0.8}
            />

            {/* Fine Glass Reflection */}
            {highlighted && (
              <circle
                cx={x - 3}
                cy={y - 3}
                r="1.2"
                fill="currentColor"
                opacity="0.65"
              />
            )}
          </g>
        );
      })}

      {/* Subtle Floating Particles */}
      <g fill="currentColor">
        {[
          [48, 42, 2],
          [155, 36, 2.5],
          [262, 35, 1.5],
          [383, 46, 2],
          [45, 230, 2.5],
          [160, 224, 1.8],
          [275, 230, 2],
          [372, 224, 1.5],
        ].map(([x, y, r], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={r}
            opacity="0.4"
            className="evexia-atom-particle"
            style={{
              animationDelay: `${index * -0.65}s`,
            }}
          />
        ))}
      </g>

      {/* Animations */}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .evexia-atom-pulse {
            transform-box: fill-box;
            transform-origin: center;
            animation: evexia-atom-pulse 4s ease-in-out infinite;
          }

          .evexia-bond-forward {
            animation: evexia-bond-flow 7s linear infinite;
          }

          .evexia-bond-reverse {
            animation: evexia-bond-flow 9s linear infinite reverse;
          }

          .evexia-atom-particle {
            animation: evexia-atom-particle 5s ease-in-out infinite;
          }

          @keyframes evexia-atom-pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.2;
            }

            50% {
              transform: scale(1.35);
              opacity: 0.55;
            }
          }

          @keyframes evexia-bond-flow {
            from {
              stroke-dashoffset: 0;
            }

            to {
              stroke-dashoffset: -252;
            }
          }

          @keyframes evexia-atom-particle {
            0%, 100% {
              opacity: 0.2;
              transform: translateY(0);
            }

            50% {
              opacity: 0.65;
              transform: translateY(-5px);
            }
          }
        }
      `}</style>
    </svg>
  );
}

/* ==========================================
   SVG CHROMATOGRAM
========================================== */

function Chromatogram({ index }: { index: number }) {
  const path = chromatograms[index % chromatograms.length];

  return (
    <figure className="relative isolate overflow-hidden rounded-[14px] border border-black/[0.065] bg-linear-to-br from-[#fafafa] to-[#eeeeee] px-3 pt-3 pb-2">
      {/* Chart Header */}
      <div className="mb-1 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-heading text-[8px] font-medium tracking-[0.1em] text-muted uppercase">
          <ScanLine size={12} strokeWidth={1.5} aria-hidden="true" />
          Sample Analysis
        </span>

        <span className="flex items-center gap-1">
          <span className="size-1 rounded-full bg-secondary" />
          <span className="size-1 rounded-full bg-secondary-dark" />
          <span className="size-1 rounded-full bg-primary" />
        </span>
      </div>

      {/* Analytical Graph */}
      <svg
        viewBox="0 0 240 82"
        role="img"
        aria-label="Illustrative chromatogram, not measured laboratory data"
        className="h-[65px] w-full overflow-visible sm:h-[78px]"
      >
        {/* Horizontal Grid */}
        {[12, 26, 40, 54, 68].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="240"
            y2={y}
            stroke="#181818"
            strokeOpacity="0.12"
            strokeWidth="0.7"
            strokeDasharray="3 4"
          />
        ))}

        {/* Vertical Grid */}
        {[0, 40, 80, 120, 160, 200, 240].map((x) => (
          <line
            key={x}
            x1={x}
            y1="5"
            x2={x}
            y2="74"
            stroke="#181818"
            strokeOpacity="0.07"
            strokeWidth="0.7"
          />
        ))}

        {/* Graph Area */}
        <path d={`${path} L240 74 L0 74 Z`} fill="#181818" fillOpacity="0.07" />

        {/* Graph Base */}
        <path
          d={path}
          fill="none"
          stroke="#a3a3a3"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated Graph */}
        <path
          d={path}
          pathLength="1"
          fill="none"
          stroke="#181818"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="evexia-chart-line"
          style={{
            animationDelay: `${index * -1.2}s`,
          }}
        />
      </svg>

      {/* Bottom Axis */}
      <div aria-hidden="true" className="flex items-center justify-between">
        {Array.from({ length: 31 }).map((_, index) => (
          <span
            key={index}
            className={`w-px bg-primary/20 ${
              index % 5 === 0 ? "h-1.5" : "h-1"
            }`}
          />
        ))}
      </div>
    </figure>
  );
}

/* ==========================================
   LABORATORY REPORT CARD
========================================== */

function ReportCard({ report, index }: { report: Report; index: number }) {
  return (
    <article className="group relative isolate mx-2 flex h-full w-[250px] shrink-0 flex-col overflow-hidden rounded-[22px] border border-white/70 bg-white p-4 shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-500 hover:border-secondary sm:mx-2.5 sm:w-[295px] sm:rounded-[26px] sm:p-5">
      {/* ==========================================
          DOCUMENT HEADER
      ========================================== */}

      <div className="mb-4 flex items-center justify-between gap-3">
        {/* EVEXIA Wordmark */}
        <div>
          <span className="block font-heading text-[15px] leading-none font-medium tracking-[0.19em] text-primary uppercase sm:text-[17px]">
            EVEXIA
          </span>

          <span className="mt-1.5 block font-sans text-[9px] font-medium tracking-[0.11em] text-muted uppercase">
            Laboratory Documentation
          </span>
        </div>

        {/* Document Icon */}
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/[0.06] bg-linear-to-br from-white via-[#f5f5f5] to-[#e2e2e2] text-primary shadow-[0_2px_6px_rgba(0,0,0,0.04)] transition-transform duration-500 motion-safe:group-hover:rotate-6 sm:size-11">
          <FileText size={21} strokeWidth={1.5} aria-hidden="true" />
        </span>
      </div>

      {/* Document Divider */}
      <div className="mb-4 h-px w-full bg-border" />

      {/* ==========================================
          PRODUCT INFORMATION
      ========================================== */}

      <div className="mb-4 flex items-center justify-between gap-3">
        <h3
          title={report.name}
          className="truncate font-heading text-[19px] leading-tight font-semibold tracking-[-0.035em] text-primary normal-case sm:text-[22px]"
        >
          {report.name}
        </h3>

        {/* Strength */}
        {report.strength && (
          <span className="inline-flex shrink-0 items-center rounded-full border border-black/[0.06] bg-surface px-2.5 py-1.5 font-heading text-[10px] leading-none font-semibold tracking-[0.03em] whitespace-nowrap text-primary uppercase">
            {report.strength}
          </span>
        )}
      </div>

      {/* Chromatogram */}
      <Chromatogram index={index} />

      {/* ==========================================
          REPORT INFORMATION
      ========================================== */}

      <dl className="mt-3 divide-y divide-black/[0.065]">
        {/* Report Type */}
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="flex items-center gap-2 font-sans text-[12px] text-muted">
            <FileText size={14} strokeWidth={1.6} aria-hidden="true" />
            Document
          </dt>

          <dd className="font-heading text-[11px] font-semibold text-primary">
            COA
          </dd>
        </div>

        {/* Application */}
        <div className="flex items-center justify-between gap-3 py-2.5">
          <dt className="flex items-center gap-2 font-sans text-[12px] text-muted">
            <FlaskConical size={14} strokeWidth={1.6} aria-hidden="true" />
            Application
          </dt>

          <dd className="font-sans text-[11px] font-medium text-primary">
            Research Only
          </dd>
        </div>
      </dl>
    </article>
  );
}

/* ==========================================
   LABORATORY TRANSPARENCY
========================================== */

export default function LaboratoryTransparency() {
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setReducedMotion(query.matches);

    update();

    query.addEventListener("change", update);

    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  /* Different Product Order For Each Row */

  const firstRow = reports;

  const secondRow = [...reports.slice(2), ...reports.slice(0, 2)].reverse();

  if (!reports.length) return null;

  return (
    <section
      aria-labelledby="laboratory-heading"
      className="relative isolate overflow-hidden bg-primary-dark px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* ==========================================
          GRAPHITE BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(
              ellipse 75% 85% at 50% 45%,
              #2c2c2c 0%,
              transparent 85%
            ),
            linear-gradient(
              125deg,
              #0b0b0b 0%,
              #191919 50%,
              #0b0b0b 100%
            )
          `,
        }}
      />

      {/* ==========================================
          MOLECULAR DECORATION
      ========================================== */}

      <Molecule className="evexia-molecule absolute -top-8 -left-16 -z-10 w-[300px] rotate-12 text-white opacity-40 sm:w-[400px] lg:-top-12 lg:-left-14 lg:w-[500px]" />

      <Molecule className="evexia-molecule absolute -right-16 -bottom-8 -z-10 w-[300px] rotate-[190deg] text-white opacity-40 sm:w-[400px] lg:-right-14 lg:-bottom-12 lg:w-[500px]" />

      {/* ==========================================
          MAIN CONTAINER
      ========================================== */}

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <header
          data-aos="fade-up"
          className="mx-auto mb-8 max-w-3xl text-center lg:mb-12"
        >
          <h2 id="laboratory-heading" className="section-heading text-white!">
            Behind the Science
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed text-white/80 sm:text-base md:text-xl">
            Explore the testing and precision behind every vial.
          </p>
        </header>

        {/* ==========================================
            DOUBLE REPORT MARQUEE
        ========================================== */}

        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="relative min-w-0 overflow-hidden"
        >
          <div
            className={`space-y-4 sm:space-y-5 ${
              reducedMotion ? "" : "evexia-report-mask"
            }`}
          >
            {[
              {
                items: firstRow,
                direction: "left" as const,
                speed: 26,
              },
              {
                items: secondRow,
                direction: "right" as const,
                speed: 23,
              },
            ].map((row) =>
              reducedMotion ? (
                <div key={row.direction} className="flex overflow-x-auto py-1">
                  {row.items.map((report, index) => (
                    <ReportCard key={report.id} report={report} index={index} />
                  ))}
                </div>
              ) : (
                <Marquee
                  key={row.direction}
                  direction={row.direction}
                  speed={row.speed}
                  pauseOnHover
                  pauseOnClick
                  autoFill
                  gradient={false}
                  className="evexia-report-marquee py-1"
                >
                  {row.items.map((report) => (
                    <ReportCard
                      key={report.id}
                      report={report}
                      index={reports.indexOf(report)}
                    />
                  ))}
                </Marquee>
              )
            )}
          </div>
        </div>

        {/* ==========================================
            SECTION CTA
        ========================================== */}

        <div
          data-aos="fade-up"
          className="mt-9 flex flex-col items-center justify-center sm:mt-12"
        >
          <Link
            href="/coa"
            className="btn-primary border-white! bg-white! text-primary!"
          >
            Explore COA Library
            <ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* ==========================================
          ANIMATIONS
      ========================================== */}

      <style jsx global>{`
        /* Marquee Edge Fade */

        .evexia-report-mask {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );

          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
        }

        .evexia-report-marquee .rfm-marquee,
        .evexia-report-marquee .rfm-initial-child-container,
        .evexia-report-marquee .rfm-child {
          display: flex;
          align-items: stretch;
        }

        .evexia-report-marquee:focus-within .rfm-marquee {
          animation-play-state: paused !important;
        }

        /* Animated Chromatogram */

        .evexia-chart-line {
          stroke-dasharray: 1;
          stroke-dashoffset: 0;
        }

        @media (prefers-reduced-motion: no-preference) {
          .evexia-chart-line {
            animation: evexia-chart-draw 6s ease-in-out infinite;
          }

          @keyframes evexia-chart-draw {
            0% {
              stroke-dashoffset: 1;
              opacity: 0.5;
            }

            45% {
              stroke-dashoffset: 0;
              opacity: 1;
            }

            85% {
              stroke-dashoffset: 0;
              opacity: 1;
            }

            100% {
              stroke-dashoffset: 0;
              opacity: 0;
            }
          }
        }

        /* Mobile */

        @media (max-width: 640px) {
          .evexia-report-mask {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 3%,
              black 97%,
              transparent 100%
            );

            mask-image: linear-gradient(
              to right,
              transparent 0%,
              black 3%,
              black 97%,
              transparent 100%
            );
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .evexia-chart-line {
            animation: none;
          }

          .evexia-report-mask {
            mask-image: none;
          }
        }
      `}</style>
    </section>
  );
}
