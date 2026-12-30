import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowUp, ShieldAlert, FlaskConical } from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Shop All", href: "/shop" },
      { label: "COA", href: "/coa" },
      { label: "Partner Program", href: "/partner-program" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Refund and Returns", href: "/refund-returns" },
    ],
  },
];

function PaymentMethods() {
  const paymentClass =
    "flex h-9 min-w-0 flex-1 items-center justify-center rounded-lg border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 [&>span]:shrink-0 [&>span]:scale-[0.78] sm:h-11 sm:w-[74px] sm:flex-none sm:[&>span]:scale-100";
  return (
    <ul
      aria-label="Accepted payment methods"
      className="flex w-full flex-nowrap items-center gap-1.5 sm:w-auto sm:gap-3"
    >
      {/* American Express */}
      <li className={paymentClass} aria-label="American Express">
        <span className="flex h-[26px] w-[78%] max-w-12 flex-col items-center justify-center rounded-xs bg-[#006FCF] font-[Arial] text-[min(11cqw,7px)] leading-[1.1] font-extrabold tracking-tight text-white sm:h-7">
          AMERICAN
          <br />
          EXPRESS
        </span>
      </li>

      {/* Visa */}
      <li className={paymentClass} aria-label="Visa">
        <span className="font-[Arial] text-[min(33cqw,22px)] leading-none font-black tracking-[-0.065em] text-[#1434CB] italic">
          VISA
        </span>
      </li>

      {/* Mastercard */}
      <li className={paymentClass} aria-label="Mastercard">
        <span className="flex flex-col items-center gap-0.5">
          <span className="relative block h-4 w-[28px] sm:h-5 sm:w-[34px]">
            <span className="absolute top-0 left-0 size-4 rounded-full bg-[#EB001B] sm:size-5" />

            <span className="absolute top-0 right-0 size-4 rounded-full bg-[#F79E1B] mix-blend-multiply sm:size-5" />
          </span>

          <span className="font-[Arial] text-[min(11cqw,7px)] leading-none font-semibold text-[#252525]">
            mastercard
          </span>
        </span>
      </li>

      {/* Venmo */}
      <li className={paymentClass} aria-label="Venmo">
        <span className="flex items-center gap-0.5 font-[Arial] font-extrabold text-[#008CFF] italic">
          <span className="text-[min(29cqw,20px)] leading-none">V</span>

          <span className="text-[min(16cqw,11px)]">venmo</span>
        </span>
      </li>

      {/* Zelle */}
      <li className={paymentClass} aria-label="Zelle">
        <span className="font-[Arial] text-[min(34cqw,23px)] leading-none font-extrabold tracking-[-0.075em] text-[#6D1ED4]">
          Zelle
        </span>
      </li>
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="evexia-footer relative isolate w-full overflow-hidden rounded-t-[28px] bg-[#101010] text-white sm:rounded-t-[40px] lg:rounded-t-[56px]">
      {/* ==========================================
          GRAPHITE BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(
              ellipse 65% 60% at 50% 100%,
              #2b2b2b 0%,
              transparent 90%
            ),
            linear-gradient(
              125deg,
              #0d0d0d 0%,
              #191919 48%,
              #101010 100%
            )
          `,
        }}
      />

      {/* Subtle Silver Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[400px] w-[75%] -translate-x-1/2 rounded-full bg-white/[0.035] blur-[120px]"
      />

      {/* Fine Metallic Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"
      />

      {/* ==========================================
          MAIN FOOTER CONTAINER
      ========================================== */}

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* ==========================================
            TOP BRAND & NAVIGATION
        ========================================== */}

        <div className="relative grid grid-cols-2 gap-x-6 gap-y-10 pt-10 pb-10 sm:grid-cols-3 sm:pt-14 sm:pb-12 lg:grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr] lg:gap-12 lg:pt-16 lg:pb-14">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="flex items-start justify-between gap-5">
              {/* EVEXIA Logo */}
              <Link
                href="/"
                aria-label="EVEXIA homepage"
                className="inline-flex items-center transition-opacity duration-300 hover:opacity-75"
              >
                <Image
                  src="/assets-v/evexia.png"
                  alt="EVEXIA"
                  width={200}
                  height={150}
                  className="h-auto w-[90px] object-contain brightness-0 invert select-none sm:w-[105px]"
                />
              </Link>

              {/* Mobile Back To Top */}
              <a
                href="#"
                aria-label="Back to top"
                className="group/top flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-all duration-500 hover:border-white hover:bg-white hover:text-primary lg:hidden"
              >
                <ArrowUp
                  size={21}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover/top:-translate-y-1"
                />
              </a>
            </div>

            {/* Brand Description */}
            <p className="mt-5 max-w-75 font-sans text-sm leading-[1.75] text-white sm:text-[16px]">
              Research peptides with a commitment to precision, transparency and
              scientific integrity.
            </p>
          </div>

          {/* ==========================================
              NAVIGATION COLUMNS
          ========================================== */}

          {footerLinks.map((column) => (
            <nav
              key={column.title}
              aria-label={`${column.title} footer links`}
              className="min-w-0 lg:pt-3"
            >
              {/* Column Heading */}
              <h3 className="mb-5 font-heading text-[12px] font-semibold tracking-[0.12em] text-white uppercase sm:mb-6 sm:text-[16px]">
                {column.title}
              </h3>

              {/* Navigation Links */}
              <ul className="space-y-3.5 sm:space-y-4">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group/link relative inline-flex items-center gap-1.5 font-sans text-[14px] font-normal text-white transition-colors duration-300 hover:text-white sm:text-[17px]"
                    >
                      <span className="relative">
                        {link.label ?? ("name" in link ? link.name : undefined)}

                        {/* Animated Underline */}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-secondary-light transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-x-100"
                        />
                      </span>

                      <ArrowUpRight
                        aria-hidden="true"
                        size={14}
                        strokeWidth={1.6}
                        className="-translate-x-1 text-white opacity-0 transition-all duration-300 group-hover/link:translate-x-0 group-hover/link:-translate-y-0.5 group-hover/link:opacity-100"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ==========================================
            RESEARCH DISCLAIMER
        ========================================== */}

        <section
          aria-labelledby="footer-fda-title"
          className="relative isolate overflow-hidden rounded-[20px] border border-white/[0.09] bg-white/[0.035] p-5 backdrop-blur-sm sm:rounded-[26px] sm:p-7"
        >
          {/* Soft Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-white/[0.025] via-transparent to-transparent"
          />

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
            {/* Disclaimer Icon */}
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] sm:size-13">
              <ShieldAlert
                size={24}
                strokeWidth={1.4}
                className="text-secondary-light"
                aria-hidden="true"
              />
            </span>

            {/* Disclaimer Content */}
            <div className="min-w-0">
              <h3
                id="footer-fda-title"
                className="font-heading text-[13px] font-semibold tracking-[0.08em] text-white uppercase sm:text-sm"
              >
                FDA Disclaimer
              </h3>

              <p className="mt-2.5 font-sans text-[12px] leading-[1.85] font-normal text-white/65 sm:text-[14px]">
                These products and statements have not been evaluated or
                approved by the United States Food and Drug Administration.
                Products are intended exclusively for laboratory and in-vitro
                research, not for human or animal consumption. They are not
                intended to diagnose, treat, cure, mitigate, or prevent any
                disease or health condition.
              </p>
            </div>
          </div>
        </section>

        {/* ==========================================
            PAYMENT METHODS & BACK TO TOP
        ========================================== */}

        <div className="flex flex-col items-start justify-between gap-5 border-b border-white/10 py-7 sm:flex-row sm:items-center lg:py-9">
          {/* Payment Methods */}
          <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:gap-7">
            <div>
              <h3 className="font-heading text-sm font-medium tracking-[-0.01em] text-white normal-case sm:text-base">
                Payment Methods
              </h3>

              <p className="mt-1 font-sans text-xs text-white/60 sm:text-[13px]">
                Available options are shown at checkout.
              </p>
            </div>

            <div className="max-w-full">
              <PaymentMethods />
            </div>
          </div>

          {/* Desktop Back To Top */}
          <a
            href="#"
            aria-label="Back to top"
            className="group/top hidden shrink-0 items-center gap-4 lg:flex"
          >
            <span className="font-heading text-[11px] font-medium tracking-[0.1em] text-white/70 uppercase transition-colors duration-300 group-hover/top:text-white">
              Back to Top
            </span>

            <span className="relative flex size-13 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/[0.04] text-white transition-all duration-500 group-hover/top:border-white group-hover/top:bg-white group-hover/top:text-primary">
              <ArrowUp
                size={22}
                strokeWidth={1.5}
                aria-hidden="true"
                className="absolute transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/top:-translate-y-14"
              />

              <ArrowUp
                size={22}
                strokeWidth={1.5}
                aria-hidden="true"
                className="absolute translate-y-14 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/top:translate-y-0"
              />
            </span>
          </a>
        </div>

        {/* ==========================================
            SIGNATURE EVEXIA TYPOGRAPHY
        ========================================== */}

        <div
          aria-hidden="true"
          className="relative isolate flex w-full items-center justify-center py-7 select-none sm:py-10 lg:py-12"
        >
          {/* Ambient Silver Glow */}
          <div className="pointer-events-none absolute inset-x-[15%] top-1/2 -z-10 h-[45%] -translate-y-1/2 rounded-full bg-white/[0.035] blur-[65px]" />

          {/* Oversized Metallic Wordmark */}
          <div className="relative flex w-full items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 1200 230"
              className="block h-auto w-full overflow-visible"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="evexia-footer-metal"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#757575" />

                  <stop offset="22%" stopColor="#d8d8d8" />

                  <stop offset="40%" stopColor="#ffffff" />

                  <stop offset="63%" stopColor="#aaaaaa" />

                  <stop offset="82%" stopColor="#e5e5e5" />

                  <stop offset="100%" stopColor="#808080" />
                </linearGradient>
              </defs>

              <text
                x="600"
                y="202"
                textAnchor="middle"
                textLength="1170"
                lengthAdjust="spacingAndGlyphs"
                fill="url(#evexia-footer-metal)"
                fontSize="260"
                fontWeight="500"
                letterSpacing="6"
                className="font-heading"
              >
                EVEXIA
              </text>
            </svg>
          </div>

          {/* ==========================================
              FLOATING CRYSTALS
          ========================================== */}

          {/* Large Crystal — Right */}
          <div className="pointer-events-none absolute top-[5%] right-[12%] z-10 aspect-square w-[16%] max-w-[190px]">
            <div className="footer-crystal-large relative size-full">
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="(max-width: 640px) 16vw, 190px"
                className="object-contain opacity-90 drop-shadow-[0_12px_18px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>

          {/* Medium Crystal — Left */}
          <div className="pointer-events-none absolute bottom-[6%] left-[8%] z-10 aspect-square w-[9%] max-w-[110px]">
            <div className="footer-crystal-small relative size-full">
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="(max-width: 640px) 9vw, 110px"
                className="object-contain opacity-90 drop-shadow-[0_8px_15px_rgba(0,0,0,0.2)]"
              />
            </div>
          </div>

          {/* Tiny Crystal — Middle */}
          <div className="pointer-events-none absolute top-[12%] left-[35%] z-10 aspect-square w-[4%] max-w-[48px]">
            <div className="footer-crystal-medium relative size-full">
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="48px"
                className="object-contain opacity-80"
              />
            </div>
          </div>
        </div>

        {/* ==========================================
            COPYRIGHT
        ========================================== */}

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 text-center sm:flex-row sm:py-6 sm:text-left">
          <p className="font-sans text-xs font-normal text-white/60 sm:text-[13px]">
            © {new Date().getFullYear()} EVEXIA. All rights reserved.
          </p>

          <p className="flex items-center gap-2.5 font-heading text-[10px] font-medium tracking-[0.12em] text-white/65 uppercase sm:text-[11px]">
            <span className="size-1.5 rotate-45 bg-linear-to-br from-white to-secondary" />
            Precision in Research
          </p>
        </div>
      </div>

      {/* ==========================================
          CRYSTAL ANIMATIONS
      ========================================== */}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .evexia-footer .footer-crystal-large {
            animation: evexia-footer-float-large 9s ease-in-out infinite;
          }

          .evexia-footer .footer-crystal-medium {
            animation: evexia-footer-float-medium 7s ease-in-out infinite;
          }

          .evexia-footer .footer-crystal-small {
            animation: evexia-footer-float-small 11s ease-in-out infinite;
          }

          @keyframes evexia-footer-float-large {
            0%,
            100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(-6px, -15px, 0) rotate(6deg);
            }
          }

          @keyframes evexia-footer-float-medium {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(5px, 9px, 0);
            }
          }

          @keyframes evexia-footer-float-small {
            0%,
            100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(8px, -12px, 0) rotate(-8deg);
            }
          }
        }
      `}</style>
    </footer>
  );
}
