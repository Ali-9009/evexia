"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScanLine, Hash, ArrowUpRight, Scan, FileCheck2 } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ==========================================
   VERIFICATION DATA
========================================== */

const verificationSteps = [
  {
    number: "01",
    title: "Scan the Code",
    description:
      "Scan the QR code on your vial to access its laboratory report.",
    icon: ScanLine,
  },
  {
    number: "02",
    title: "Match the Batch",
    description:
      "Match the batch number on your vial with the corresponding COA.",
    icon: Hash,
  },
];

/* ==========================================
   SVG CURVE GENERATOR
========================================== */

type Point = {
  x: number;
  y: number;
};

function createPath(start: Point, end: Point) {
  const distance = end.x - start.x;

  return `
    M ${start.x} ${start.y}
    C
      ${start.x + distance * 0.48} ${start.y},
      ${end.x - distance * 0.48} ${end.y},
      ${end.x} ${end.y}
  `;
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function ProductVerification() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const product = productRef.current;
    const svg = svgRef.current;

    if (!section || !stage || !product || !svg) return;

    const mm = gsap.matchMedia();

    /* ==========================================
       RESPONSIVE GSAP SYSTEM
    ========================================== */

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const desktop = Boolean(context.conditions?.desktop);
        const reduceMotion = Boolean(context.conditions?.reduceMotion);

        /* ==========================================
           ELEMENTS
        ========================================== */

        const cards = Array.from(
          stage.querySelectorAll<HTMLElement>(".verification-card")
        );

        const checkpoints = Array.from(
          stage.querySelectorAll<HTMLElement>(".verification-checkpoint")
        );

        const rings = Array.from(
          stage.querySelectorAll<HTMLElement>(".verification-checkpoint-ring")
        );

        const icons = Array.from(
          stage.querySelectorAll<HTMLElement>(".verification-icon")
        );

        const basePaths = Array.from(
          svg.querySelectorAll<SVGPathElement>(".verification-base-path")
        );

        const activePaths = Array.from(
          svg.querySelectorAll<SVGPathElement>(".verification-active-path")
        );

        const dot = svg.querySelector<SVGCircleElement>(
          ".verification-moving-dot"
        );

        const dotHalo = svg.querySelector<SVGCircleElement>(
          ".verification-moving-halo"
        );

        const scanner = stage.querySelector<HTMLElement>(
          ".verification-scanner"
        );

        if (!dot || !dotHalo || !scanner) return;

        /* ==========================================
           PATH ANIMATION STATE
        ========================================== */

        const progress = [{ value: 0 }, { value: 0 }];

        const lengths = [0, 0];

        let movingPath = -1;

        /* ==========================================
           DRAW ACTIVE LINE AND MOVING DOT
        ========================================== */

        const renderPath = (index: number) => {
          const path = activePaths[index];
          const length = lengths[index];

          if (!path || !length) return;

          const value = gsap.utils.clamp(0, 1, progress[index].value);

          /* Progressive line drawing */
          path.setAttribute("stroke-dasharray", `${length} ${length}`);

          path.setAttribute("stroke-dashoffset", String(length * (1 - value)));

          /* Only one moving indicator */
          if (movingPath !== index) return;

          const point = path.getPointAtLength(length * value);

          dot.setAttribute("cx", String(point.x));
          dot.setAttribute("cy", String(point.y));

          dotHalo.setAttribute("cx", String(point.x));
          dotHalo.setAttribute("cy", String(point.y));
        };

        /* ==========================================
           CALCULATE PERFECT SVG CONNECTIONS
        ========================================== */

        const drawPaths = () => {
          if (!desktop) return;

          const svgRect = svg.getBoundingClientRect();
          const productRect = product.getBoundingClientRect();

          if (!svgRect.width || !svgRect.height) return;

          if (!checkpoints[0] || !checkpoints[1]) return;

          svg.setAttribute("viewBox", `0 0 ${svgRect.width} ${svgRect.height}`);

          /* Get exact checkpoint coordinates */
          const points = checkpoints.map((checkpoint) => {
            const rect = checkpoint.getBoundingClientRect();

            return {
              x: rect.left - svgRect.left + rect.width / 2,
              y: rect.top - svgRect.top + rect.height / 2,
            };
          });

          /* Both connections share one center height */

          const centerY = (points[0].y + points[1].y) / 2;

          const centerX =
            productRect.left - svgRect.left + productRect.width / 2;

          /* Starts slightly inside vial edges */

          const vialOffset = productRect.width * 0.29;

          const vialLeft = {
            x: centerX - vialOffset,
            y: centerY,
          };

          const vialRight = {
            x: centerX + vialOffset,
            y: centerY,
          };

          /* Left card → Vial */
          const leftPath = createPath(points[0], vialLeft);

          /* Vial → Right card */
          const rightPath = createPath(vialRight, points[1]);

          const pathData = [leftPath, rightPath];

          pathData.forEach((data, index) => {
            const basePath = basePaths[index];
            const activePath = activePaths[index];

            if (!basePath || !activePath) return;

            basePath.setAttribute("d", data);
            activePath.setAttribute("d", data);

            lengths[index] = activePath.getTotalLength();

            renderPath(index);
          });
        };

        drawPaths();

        /* ==========================================
           RESPONSIVE RECALCULATION
        ========================================== */

        let frame = 0;

        const scheduleDraw = () => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(drawPaths);
        };

        const observer = new ResizeObserver(scheduleDraw);

        observer.observe(stage);
        observer.observe(product);

        cards.forEach((card) => observer.observe(card));

        window.addEventListener("resize", scheduleDraw);

        ScrollTrigger.addEventListener("refresh", scheduleDraw);

        const cleanup = () => {
          cancelAnimationFrame(frame);

          observer.disconnect();

          window.removeEventListener("resize", scheduleDraw);

          ScrollTrigger.removeEventListener("refresh", scheduleDraw);

          dot.style.opacity = "0";
          dotHalo.style.opacity = "0";
        };

        /* ==========================================
           REDUCED MOTION
        ========================================== */

        if (reduceMotion) {
          progress.forEach((item, index) => {
            item.value = 1;
            renderPath(index);
          });

          gsap.set(scanner, {
            opacity: 0,
          });

          return cleanup;
        }

        /* ==========================================
           SECTION ENTRANCE
        ========================================== */

        const entrance = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 82%",
            once: true,
          },
        });

        entrance
          .from(".verification-header", {
            autoAlpha: 0,
            y: 22,
            duration: 0.8,
            ease: "power3.out",
          })

          .from(
            ".verification-product-image",
            {
              autoAlpha: 0,
              scale: 0.92,
              duration: 1,
              ease: "power3.out",
            },
            "-=0.55"
          )

          .from(
            ".verification-corner",
            {
              autoAlpha: 0,
              scale: 0.6,
              stagger: 0.07,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.65"
          )

          .from(
            cards,
            {
              autoAlpha: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power2.out",
            },
            "-=0.45"
          )

          .from(
            ".verification-cta",
            {
              autoAlpha: 0,
              y: 15,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.3"
          );

        /* ==========================================
           MOBILE SCANNING ANIMATION
        ========================================== */

        if (!desktop) {
          const mobileScanner = gsap.timeline({
            repeat: -1,
            repeatDelay: 0.8,

            scrollTrigger: {
              trigger: stage,
              start: "top bottom",
              end: "bottom top",
              toggleActions: "play pause resume pause",
            },
          });

          mobileScanner
            .set(scanner, {
              top: "12%",
              opacity: 0,
            })
            .to(scanner, {
              opacity: 1,
              duration: 0.3,
            })
            .to(
              scanner,
              {
                top: "88%",
                duration: 2.5,
                ease: "sine.inOut",
              },
              0
            )
            .to(
              scanner,
              {
                opacity: 0,
                duration: 0.35,
              },
              2.15
            );

          return cleanup;
        }

        /* ==========================================
           INITIAL DESKTOP STATES
        ========================================== */

        gsap.set([dot, dotHalo], {
          opacity: 0,
        });

        gsap.set(rings, {
          scale: 1,
          opacity: 0,
          transformOrigin: "center center",
        });

        gsap.set(scanner, {
          top: "12%",
          opacity: 0,
        });

        gsap.set(activePaths, {
          opacity: 1,
        });

        /* ==========================================
           MASTER VERIFICATION TIMELINE
        ========================================== */

        const timeline = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.45,

          scrollTrigger: {
            trigger: stage,
            start: "top 85%",
            end: "bottom top",
            toggleActions: "play pause resume pause",
            onEnter: drawPaths,
            onEnterBack: drawPaths,
          },
        });

        /* ==========================================
           RESET EVERY CYCLE
        ========================================== */

        timeline.call(
          () => {
            movingPath = 0;

            progress[0].value = 0;
            progress[1].value = 0;

            renderPath(0);
            renderPath(1);
          },
          [],
          0
        );

        timeline.set(
          activePaths,
          {
            opacity: 1,
          },
          0
        );

        /* ==========================================
           STEP 01 — ACTIVATE FIRST CARD
        ========================================== */

        timeline.fromTo(
          rings[0],
          {
            scale: 0.8,
            opacity: 0.5,
          },
          {
            scale: 3.5,
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
            immediateRender: false,
          },
          0.05
        );

        timeline.to(
          icons[0],
          {
            scale: 1.12,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
          },
          0.05
        );

        /* ==========================================
           FIRST CURVE — CARD TO VIAL
        ========================================== */

        timeline.to(
          [dot, dotHalo],
          {
            opacity: 1,
            duration: 0.12,
          },
          0.15
        );

        timeline.fromTo(
          progress[0],
          {
            value: 0,
          },
          {
            value: 1,
            duration: 1.35,
            ease: "power1.inOut",
            immediateRender: false,

            onUpdate: () => {
              renderPath(0);
            },
          },
          0.15
        );

        timeline.to(
          [dot, dotHalo],
          {
            opacity: 0,
            duration: 0.15,
          },
          1.35
        );

        /* ==========================================
           CENTER VIAL — QR SCANNING
        ========================================== */

        timeline.set(
          scanner,
          {
            top: "12%",
            opacity: 0,
          },
          1.4
        );

        timeline.to(
          scanner,
          {
            opacity: 1,
            duration: 0.25,
          },
          1.4
        );

        timeline.to(
          scanner,
          {
            top: "87%",
            duration: 1.65,
            ease: "sine.inOut",
          },
          1.4
        );

        timeline.to(
          scanner,
          {
            opacity: 0,
            duration: 0.25,
          },
          2.8
        );

        /* Scanner Corners Respond */

        timeline.to(
          ".verification-corner",
          {
            borderColor: "rgba(24,24,24,0.8)",
            duration: 0.4,
            stagger: 0.05,
          },
          1.4
        );

        timeline.to(
          ".verification-corner",
          {
            borderColor: "rgba(24,24,24,0.3)",
            duration: 0.45,
          },
          2.65
        );

        /* ==========================================
           SECOND CURVE — VIAL TO CARD
        ========================================== */

        timeline.call(
          () => {
            movingPath = 1;

            renderPath(1);
          },
          [],
          3
        );

        timeline.to(
          [dot, dotHalo],
          {
            opacity: 1,
            duration: 0.12,
          },
          3
        );

        timeline.fromTo(
          progress[1],
          {
            value: 0,
          },
          {
            value: 1,
            duration: 1.35,
            ease: "power1.inOut",
            immediateRender: false,

            onUpdate: () => {
              renderPath(1);
            },
          },
          3
        );

        /* ==========================================
           STEP 02 — CONFIRMATION
        ========================================== */

        timeline.fromTo(
          rings[1],
          {
            scale: 0.8,
            opacity: 0.5,
          },
          {
            scale: 3.5,
            opacity: 0,
            duration: 0.85,
            ease: "power2.out",
            immediateRender: false,
          },
          4.2
        );

        timeline.to(
          icons[1],
          {
            scale: 1.12,
            duration: 0.3,
            repeat: 1,
            yoyo: true,
            ease: "power2.out",
          },
          4.2
        );

        timeline.to(
          [dot, dotHalo],
          {
            opacity: 0,
            duration: 0.2,
          },
          4.32
        );

        /* ==========================================
           SOFT RESET
        ========================================== */

        timeline.to(
          activePaths,
          {
            opacity: 0,
            duration: 0.65,
            ease: "sine.inOut",
          },
          4.85
        );

        return cleanup;
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="product-verification"
      aria-labelledby="verification-heading"
      className="relative isolate w-full overflow-hidden px-4 sm:px-6  lg:px-8 "
    >
      {/* ==========================================
          SILVER BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background: `
            linear-gradient(
              180deg,
              #ffffff 0%,
              #fafafa 15%,
              #f4f4f4 50%,
              #fafafa 85%,
              #ffffff 100%
            )
          `,
        }}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <header className="verification-header mx-auto mb-9 max-w-4xl text-center sm:mb-12 lg:mb-16">
          <h2 id="verification-heading" className="section-heading">
            Verify Purity
          </h2>

          <p className="mx-auto mt-3 font-sans text-md text-muted sm:text-base md:text-xl">
            Scan the QR code to verify your batch and view lab results.
          </p>
        </header>

        {/* ==========================================
            VERIFICATION STAGE
        ========================================== */}

        <div
          ref={stageRef}
          className="relative isolate mx-auto grid w-full max-w-[1180px] grid-cols-2 items-center gap-3 sm:gap-5 lg:grid-cols-[1fr_1.2fr_1fr] lg:gap-10 xl:gap-16"
        >
          {/* ==========================================
              SVG CONNECTION SYSTEM
          ========================================== */}

          <svg
            ref={svgRef}
            aria-hidden="true"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-[1] hidden size-full overflow-visible lg:block"
          >
            {/* Inactive Dashed Silver Paths */}

            {verificationSteps.map((step) => (
              <path
                key={`base-${step.number}`}
                className="verification-base-path"
                fill="none"
                stroke="#bcbcbc"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
            ))}

            {/* Animated Graphite Paths */}

            {verificationSteps.map((step) => (
              <path
                key={`active-${step.number}`}
                className="verification-active-path"
                fill="none"
                stroke="#292929"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ))}

            {/* Traveling Halo */}

            <circle
              className="verification-moving-halo"
              r="11"
              fill="#181818"
              fillOpacity="0.1"
              opacity="0"
            />

            {/* Traveling Dot */}

            <circle
              className="verification-moving-dot"
              r="4.5"
              fill="#181818"
              stroke="#ffffff"
              strokeWidth="1.5"
              opacity="0"
            />
          </svg>

          {/* ==========================================
              CENTER VIAL
          ========================================== */}

          <div className="relative z-10 col-span-2 row-start-1 flex min-w-0 flex-col items-center justify-center lg:col-span-1 lg:col-start-2 lg:row-start-1">
            <div
              ref={productRef}
              className="relative aspect-[0.72] w-[195px] max-w-full sm:w-[235px] lg:w-[270px] xl:w-[290px]"
            >
              {/* Ground Shadow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[22%] bottom-[1%] left-[22%] -z-10 h-5 rounded-[100%] bg-black/15 blur-xl"
              />

              {/* ==========================================
                  SCANNER FRAME
              ========================================== */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[2%] inset-y-[7%] z-20"
              >
                {/* Top Left */}
                <span className="verification-corner absolute top-0 left-0 size-5 rounded-tl-[7px] border-t border-l border-primary/30 sm:size-6 lg:size-7" />

                {/* Top Right */}
                <span className="verification-corner absolute top-0 right-0 size-5 rounded-tr-[7px] border-t border-r border-primary/30 sm:size-6 lg:size-7" />

                {/* Bottom Left */}
                <span className="verification-corner absolute bottom-0 left-0 size-5 rounded-bl-[7px] border-b border-l border-primary/30 sm:size-6 lg:size-7" />

                {/* Bottom Right */}
                <span className="verification-corner absolute right-0 bottom-0 size-5 rounded-br-[7px] border-r border-b border-primary/30 sm:size-6 lg:size-7" />
              </div>

              {/* ==========================================
                  PRODUCT IMAGE
              ========================================== */}

              <div className="verification-product-image absolute inset-0 z-10">
                <Image
                  src="/assets-v/verification.png"
                  alt="EVEXIA research vial with demonstration QR code"
                  fill
                  sizes="(max-width: 639px) 195px, (max-width: 1023px) 235px, (max-width: 1279px) 270px, 290px"
                  className="pointer-events-none object-contain drop-shadow-[0_12px_14px_rgba(0,0,0,0.09)] select-none"
                />
              </div>

              {/* ==========================================
                  QR SCANNING ANIMATION
              ========================================== */}

              <div
                aria-hidden="true"
                className="verification-scanner pointer-events-none absolute top-[12%] right-[5%] left-[5%] z-30 opacity-0"
              >
                {/* Laser Line */}
                <div className="relative h-px w-full bg-linear-to-r from-transparent via-primary to-transparent">
                  <span className="absolute top-1/2 left-1/2 h-[2px] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/35 blur-[1px]" />
                </div>

                {/* Soft Scanner Trail */}
                <div className="absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-primary/[0.085] to-transparent" />
              </div>
            </div>
          </div>

          {/* ==========================================
              VERIFICATION CARDS
          ========================================== */}

          {verificationSteps.map((step, index) => {
            const Icon = step.icon;
            const isLeft = index === 0;

            return (
              <div
                key={step.number}
                className={`verification-card relative z-20 mt-5 h-full min-w-0 lg:row-start-1 lg:mt-0 lg:h-auto ${
                  isLeft
                    ? "lg:col-start-1 lg:-translate-y-[68px]"
                    : "lg:col-start-3 lg:translate-y-[68px]"
                }`}
              >
                {/* ==========================================
                    CONNECTION CHECKPOINT
                ========================================== */}

                <div
                  aria-hidden="true"
                  className={`verification-checkpoint pointer-events-none absolute top-1/2 z-30 hidden size-3 -translate-y-1/2 items-center justify-center lg:flex ${
                    isLeft ? "-right-1.5" : "-left-1.5"
                  }`}
                >
                  {/* Animated Ring */}
                  <span className="verification-checkpoint-ring absolute inset-0 rounded-full border border-primary opacity-0" />

                  {/* Soft Outer Halo */}
                  <span className="absolute -inset-1 rounded-full bg-black/[0.06]" />

                  {/* Static Endpoint */}
                  <span className="relative block size-3 rounded-full border-2 border-white bg-primary" />
                </div>

                {/* ==========================================
                    PREMIUM CARD
                ========================================== */}

                <article className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-black/[0.065] bg-white p-4 shadow-[0_5px_25px_rgba(0,0,0,0.035)] transition-[border-color,box-shadow] duration-500 hover:border-black/15 hover:shadow-[0_12px_38px_rgba(0,0,0,0.07)] sm:rounded-[24px] sm:p-6 lg:rounded-[28px] lg:p-7 xl:p-8">
                  {/* Silver Surface */}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-white via-white to-[#f9f9f9]"
                  />

                  {/* Card Top */}

                  <div className="flex items-start justify-between gap-2">
                    {/* Icon */}

                    <div className="relative flex size-11 shrink-0 items-center justify-center rounded-[15px] border border-black/[0.055] bg-linear-to-br from-white via-[#fafafa] to-[#e9e9e9] shadow-[0_4px_12px_rgba(0,0,0,0.04),inset_0_1px_2px_rgba(255,255,255,0.95)] transition-shadow duration-500 group-hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)] sm:size-14 sm:rounded-[19px] lg:size-[60px] lg:rounded-[21px]">
                      <span className="verification-icon flex items-center justify-center">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.45}
                          className="size-[22px] text-primary sm:size-7 lg:size-[29px]"
                        />
                      </span>
                    </div>

                    {/* Step Number */}

                    <span
                      aria-hidden="true"
                      className="font-heading text-[28px] leading-none font-light tracking-[-0.055em] text-black/[0.13] transition-colors duration-500 group-hover:text-black/25 sm:text-[38px] lg:text-[44px]"
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Card Information */}

                  <div className="mt-5 sm:mt-6 lg:mt-7">
                    <span className="flex items-center gap-2 font-heading text-[9px] leading-none font-medium tracking-[0.17em] text-muted uppercase sm:text-[10px]">
                      Step {step.number}
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-black/15 transition-[width] duration-500 group-hover:w-10"
                      />
                    </span>

                    <h3 className="mt-2 font-heading text-[15px] leading-[1.25] font-semibold tracking-[-0.025em] text-primary sm:mt-2.5 sm:text-xl lg:text-[21px] xl:text-[24px]">
                      {step.title}
                    </h3>

                    <p className="mt-2 font-sans text-xs leading-[1.65] font-normal text-muted sm:mt-2.5 sm:text-sm lg:text-[15px] lg:leading-[1.7]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* ==========================================
            BOTTOM CTA
        ========================================== */}

        <div className="verification-cta mt-9 flex items-center justify-center text-center sm:mt-12 lg:mt-14">
          <Link href="/coa" className="btn-primary">
            <FileCheck2 size={18} strokeWidth={1.6} aria-hidden="true" />
            View Lab Reports
            <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
