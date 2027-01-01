"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  ArrowRight,
  Atom,
  FlaskConical,
  BadgeCheck,
  Truck,
} from "lucide-react";
import { Fragment } from "react";
import {} from "lucide-react";

let aosInitialized = false;

const heroWords = ["Research", "Science", "Discovery"];

const heroFeatures = [
  {
    title: "≥99%+",
    description: "Verified Purity",
    icon: BadgeCheck,
    href: "/coa",
  },
  {
    title: "Same-Day",
    description: "Shipping",
    icon: Truck,
    href: "/track-order",
  },
  {
    title: "USA",
    description: "Lab Tested",
    icon: FlaskConical,
    href: "/coa",
  },
];

export default function HomeHero() {
  useEffect(() => {
    if (!aosInitialized) {
      AOS.init({
        duration: 850,
        easing: "ease-out-cubic",
        once: true,
        offset: 0,
        mirror: false,
        disable: () =>
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });

      aosInitialized = true;
    }

    const frame = requestAnimationFrame(() => {
      AOS.refreshHard();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate w-full overflow-hidden bg-[#f5f5f5]"
    >
      {/* ==========================================
          SOFT SILVER BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            radial-gradient(
              ellipse 65% 85% at 72% 45%,
              #ffffff 0%,
              transparent 80%
            ),
            linear-gradient(
              120deg,
              #f3f3f3 0%,
              #f8f8f8 50%,
              #f1f1f1 100%
            )
          `,
        }}
      />

      {/* ==========================================
          MAIN CONTAINER
      ========================================== */}

      <div className="relative mx-auto grid w-full max-w-340 grid-cols-1 items-center gap-0 px-5 pt-28 sm:px-6 sm:pt-32 lg:min-h-[min(100svh,850px)] lg:grid-cols-[46%_54%] lg:px-10 lg:pt-24 lg:pb-5">
        {/* ==========================================
      LEFT CONTENT
  ========================================== */}

        <div className="relative z-10 flex w-full flex-col items-center text-center lg:items-start lg:pt-5 lg:pb-32 lg:text-left xl:pb-20">
          {/* Premium Verification Badge */}
          <div
            data-aos="fade-up"
            data-aos-delay="50"
            className="group mb-5 inline-flex w-fit items-center gap-3 rounded-full border border-black/[0.08] bg-linear-to-r from-white via-[#fafafa] to-[#eeeeee] py-1.5 pr-5 pl-1.5 shadow-[0_3px_12px_rgba(0,0,0,0.045),inset_0_1px_2px_rgba(255,255,255,0.9)] sm:gap-3.5 sm:py-2 sm:pr-6 sm:pl-2 lg:mb-7"
          >
            {/* Verification Seal */}
            <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#505050] via-primary to-black shadow-[0_3px_8px_rgba(0,0,0,0.15)] sm:size-10 lg:size-11">
              <BadgeCheck
                aria-hidden="true"
                strokeWidth={1.6}
                className="size-[21px] text-white transition-transform duration-500 motion-safe:group-hover:scale-110 sm:size-6 lg:size-[26px]"
              />
            </span>

            {/* 5X Highlight */}
            <span className="font-heading text-[19px] leading-none font-bold tracking-[-0.035em] text-primary sm:text-[22px] lg:text-[24px]">
              5X
            </span>

            {/* Silver Divider */}
            <span
              aria-hidden="true"
              className="h-6 w-px bg-linear-to-b from-transparent via-black/35 to-transparent"
            />

            {/* Badge Text */}
            <span className="font-heading text-xs leading-none font-semibold tracking-[0.12em] whitespace-nowrap text-primary uppercase sm:text-[14px] lg:text-[15px]">
              Batch Tested
            </span>
          </div>
          {/* ==========================================
    ANIMATED HERO HEADING
========================================== */}

          <h1
            id="hero-heading"
            data-aos="fade-up"
            data-aos-delay="150"
            className="font-heading text-[clamp(2rem,8.5vw,3.5rem)] leading-[1.1] font-medium tracking-[0.025em] text-primary uppercase lg:text-[clamp(2.6rem,4.1vw,4.125rem)]"
          >
            {/* Static Heading */}
            <span className="block">Precision in</span>

            {/* Accessible Heading */}
            <span className="sr-only"> Research</span>

            {/* Animated Words */}
            <span aria-hidden="true" className="relative grid overflow-hidden">
              {heroWords.map((word, index) => (
                <span
                  key={word}
                  className="evexia-hero-word col-start-1 row-start-1 block whitespace-nowrap"
                  style={{
                    animationDelay: `${index * 3 - 0.6}s`,
                  }}
                >
                  {word}
                </span>
              ))}
            </span>
          </h1>
          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="250"
            className="mt-5 max-w-[490px] font-sans text-md leading-[1.6] font-normal text-muted sm:text-base md:text-xl"
          >
            Explore EVEXIA’s collection of research peptides and laboratory
            compounds, developed exclusively for scientific investigation and
            laboratory research.
          </p>
          {/* CTA BUTTONS */}
          <div
            data-aos="fade-up"
            data-aos-delay="350"
            className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:mt-8 lg:justify-start lg:gap-4"
          >
            {/* Primary Button */}
            <Link href="/shop" className="btn-primary">
              Shop Collection
            </Link>

            {/* Secondary Button */}
            <Link href="/coa" className="btn-secondary">
              Lab Results
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
          {/* PREMIUM FEATURE STRIP — DESKTOP ONLY */}
          <div
            data-aos="fade-up"
            data-aos-delay="450"
            className="mt-10 hidden w-full max-w-[510px] items-center justify-between lg:flex xl:mt-12"
          >
            {heroFeatures.map(
              ({ title, description, icon: Icon, href }, index) => (
                <Fragment key={title}>
                  {/* Vertical Divider */}
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-9 w-px shrink-0 bg-linear-to-b from-transparent via-black/20 to-transparent"
                    />
                  )}

                  {/* Feature */}
                  <Link
                    href={href}
                    className="group flex items-center gap-2.5 xl:gap-3"
                  >
                    {/* Silver Icon */}
                    <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full border border-black/[0.055] bg-linear-to-br from-white via-[#f8f8f8] to-[#e8e8e8] shadow-[0_3px_10px_rgba(0,0,0,0.045),inset_0_1px_2px_rgba(255,255,255,0.9)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_6px_16px_rgba(0,0,0,0.09)] xl:size-11">
                      <Icon
                        aria-hidden="true"
                        strokeWidth={1.45}
                        className="size-5 text-primary transition-transform duration-300 group-hover:scale-110 xl:size-[21px]"
                      />
                    </span>

                    {/* Feature Text */}
                    <div className="flex flex-col gap-0.5 text-left">
                      <span className="font-heading leading-tight font-semibold tracking-[0.015em] whitespace-nowrap text-primary text-md">
                        {title}
                      </span>

                      <span className="font-sans text-sm leading-tight whitespace-nowrap text-gray-600">
                        {description}
                      </span>
                    </div>
                  </Link>
                </Fragment>
              )
            )}
          </div>
        </div>

        {/* ==========================================
      EVEXIA BACKGROUND WATERMARK
  ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-1/2 z-0 -translate-x-1/2 select-none lg:bottom-6 lg:left-10 lg:translate-x-0"
        >
          <span className="block font-heading text-[20vw] leading-none font-light tracking-[0.025em] whitespace-nowrap text-black/[0.04] uppercase lg:text-[clamp(5.5rem,9vw,8.5rem)]">
            EVEXIA
          </span>
        </div>

        {/* ==========================================
    RIGHT PRODUCT IMAGE
========================================== */}

        <div
          data-aos="fade-left"
          data-aos-delay="200"
          data-aos-duration="1100"
          className="relative z-[1] mt-6 flex w-full min-w-0 items-center justify-center sm:mt-8 lg:mt-0 lg:self-stretch"
        >
          {/* Soft Ambient Silver Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[10%] -z-10 rounded-full bg-white/70 blur-3xl"
          />

          {/* Oversized Product Composition */}
          <div className="pointer-events-none relative w-[125%] max-w-none shrink-0 select-none sm:w-[115%] lg:absolute lg:top-[56%] lg:left-[60%] lg:w-[155%] lg:-translate-x-1/2 lg:-translate-y-1/2 xl:w-[160%] 2xl:w-[165%]">
            <Image
              src="/assets-v/vial.png"
              alt="EVEXIA BPC-157 10mg Research Peptide"
              width={1200}
              height={1200}
              priority
              sizes="(max-width: 640px) 125vw, (max-width: 1023px) 115vw, (max-width: 1360px) 85vw, 1150px"
              className="pointer-events-none block h-auto w-full max-w-none object-contain select-none"
            />
          </div>
        </div>
      </div>
      {/* ==========================================
          HERO WORD ANIMATION
      ========================================== */}

      <style jsx global>{`
        .evexia-hero-word {
          opacity: 0;
          transform: translate3d(0, 110%, 0);
          filter: blur(7px);
          will-change: transform, opacity, filter;

          animation: evexia-word-reveal 9s cubic-bezier(0.65, 0, 0.35, 1)
            infinite;
        }

        @keyframes evexia-word-reveal {
          0% {
            opacity: 0;
            transform: translate3d(0, 110%, 0);
            filter: blur(7px);
          }

          6.66%,
          33.33% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
            filter: blur(0);
          }

          40%,
          100% {
            opacity: 0;
            transform: translate3d(0, -110%, 0);
            filter: blur(7px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .evexia-hero-word {
            animation: none;
            opacity: 0;
            transform: none;
            filter: none;
            will-change: auto;
          }

          .evexia-hero-word:first-child {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
