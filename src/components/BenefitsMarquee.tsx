"use client";

import { createElement, useEffect, useState } from "react";
import Script from "next/script";
import Marquee from "react-fast-marquee";

const benefits = [
  {
    title: "≥99% Verified Purity",
    icon: "/icons/content.json",
  },
  {
    title: "5X Batch Testing",
    icon: "/icons/verified.json",
  },
  {
    title: "Same-Day Dispatch",
    icon: "/icons/truck.json",
  },
  {
    title: "Independent US Lab Testing",
    icon: "/icons/sterility.json",
  },
  {
    title: "Secure Packaging",
    icon: "/icons/package.json",
  },
  {
    title: "Nationwide Shipping",
    icon: "/icons/globe.json",
  },
  {
    title: "24/7 Customer Support",
    icon: "/icons/support.json",
  },
];

export default function BenefitsMarquee() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotion = () => setReducedMotion(media.matches);

    updateMotion();

    media.addEventListener("change", updateMotion);

    return () => {
      media.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <section
      aria-label="EVEXIA customer benefits"
      className="evexia-benefits relative isolate w-full overflow-hidden bg-primary"
    >
      {/* Lordicon Player */}
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="afterInteractive"
      />

      {/* Graphite Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(
              110deg,
              var(--color-primary-dark) 0%,
              var(--color-primary) 25%,
              #232323 50%,
              var(--color-primary) 75%,
              var(--color-primary-dark) 100%
            )
          `,
        }}
      />

      {/* Top Silver Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Benefits Marquee */}
      <div className="evexia-benefits-mask relative py-2 sm:py-2.5">
        <Marquee
          speed={35}
          direction="left"
          pauseOnHover
          pauseOnClick
          autoFill
          gradient={false}
          play={!reducedMotion}
        >
          {benefits.map(({ title, icon }, index) => (
            <div key={title} className="group flex shrink-0 items-center">
              {/* Benefit Content */}
              <div className="flex items-center gap-2 px-5 sm:gap-2.5 sm:px-7 lg:gap-3 lg:px-9">
                {/* Animated Lordicon */}
                <div className="relative flex size-7 shrink-0 items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110 sm:size-8 lg:size-9">
                  {createElement("lord-icon", {
                    src: icon,
                    trigger: reducedMotion ? undefined : "loop",
                    delay: String(2000 + index * 300),
                    colors: "primary:#ffffff,secondary:#bcbcbc",
                    "aria-hidden": "true",
                    className: "block h-full w-full",
                  })}
                </div>

                {/* Benefit Title */}
                <span className="font-heading text-[10px] leading-none font-medium tracking-[0.065em] whitespace-nowrap text-white/90 uppercase transition-colors duration-300 group-hover:text-white sm:text-[11px] lg:text-xs">
                  {title}
                </span>
              </div>

              {/* Premium Silver Separator */}
              <div
                aria-hidden="true"
                className="relative flex shrink-0 items-center justify-center gap-1.5"
              >
                <span className="h-px w-2 bg-linear-to-r from-transparent to-secondary/50 sm:w-3" />

                <span className="size-[5px] rotate-45 bg-linear-to-br from-white via-secondary-light to-secondary transition-transform duration-500 group-hover:rotate-135" />

                <span className="h-px w-2 bg-linear-to-r from-secondary/50 to-transparent sm:w-3" />
              </div>
            </div>
          ))}
        </Marquee>
      </div>

      {/* Bottom Silver Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-linear-to-r from-transparent via-white/15 to-transparent"
      />

      <style jsx>{`
        /* Soft Edge Fade */

        .evexia-benefits-mask {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );

          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
        }

        /* Lordicon */

        .evexia-benefits :global(lord-icon) {
          display: block;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        /* Mobile */

        @media (max-width: 640px) {
          .evexia-benefits-mask {
            -webkit-mask-image: linear-gradient(
              to right,
              transparent,
              black 3%,
              black 97%,
              transparent
            );

            mask-image: linear-gradient(
              to right,
              transparent,
              black 3%,
              black 97%,
              transparent
            );
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .evexia-benefits-mask :global(.rfm-marquee) {
            animation-play-state: paused !important;
          }

          .evexia-benefits-mask :global(.rfm-marquee-container) {
            overflow-x: auto;
          }
        }
      `}</style>
    </section>
  );
}
