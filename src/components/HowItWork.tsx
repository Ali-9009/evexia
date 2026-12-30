"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ShoppingBag,
  ClipboardCheck,
  PackageCheck,
  Truck,
  MapPinCheck,
  ArrowUpRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ==========================================
   EVEXIA ORDER JOURNEY
========================================== */

const steps = [
  {
    number: "01",
    title: "Place Your Order",
    description: "Choose your research peptides and complete checkout.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "Order Confirmed",
    description: "Your order details are reviewed and confirmed.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Carefully Packed",
    description: "Your products are securely prepared for transit.",
    icon: PackageCheck,
  },
  {
    number: "04",
    title: "On Its Way",
    description: "Your shipment is dispatched with tracking details.",
    icon: Truck,
  },
  {
    number: "05",
    title: "Track & Receive",
    description: "Follow your shipment directly to your doorstep.",
    icon: MapPinCheck,
  },
];

type Point = {
  x: number;
  y: number;
};

/* ==========================================
   GENERATE RESPONSIVE SVG PATHS
========================================== */

function createPath(start: Point, end: Point, desktop: boolean, index: number) {
  if (desktop) {
    const distance = end.x - start.x;

    return `
      M ${start.x} ${start.y}
      C
        ${start.x + distance * 0.48} ${start.y},
        ${end.x - distance * 0.48} ${end.y},
        ${end.x} ${end.y}
    `;
  }

  const distance = end.y - start.y;
  const curve = index % 2 === 0 ? 26 : -26;

  return `
    M ${start.x} ${start.y}
    C
      ${start.x + curve} ${start.y + distance * 0.35},
      ${end.x + curve} ${end.y - distance * 0.35},
      ${end.x} ${end.y}
  `;
}

/* ==========================================
   MAIN COMPONENT
========================================== */

export default function HowItWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const svg = svgRef.current;

    if (!section || !stage || !svg) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        reducedMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reducedMotion } = context.conditions as {
          desktop: boolean;
          mobile: boolean;
          reducedMotion: boolean;
        };

        const checkpoints = Array.from(
          stage.querySelectorAll<HTMLElement>(".journey-checkpoint")
        );

        const icons = Array.from(
          stage.querySelectorAll<HTMLElement>(".journey-icon")
        );

        const contents = Array.from(
          stage.querySelectorAll<HTMLElement>(".journey-content")
        );

        const numbers = Array.from(
          stage.querySelectorAll<HTMLElement>(".journey-number")
        );

        const rings = Array.from(
          stage.querySelectorAll<HTMLElement>(".journey-ring")
        );

        const basePaths = Array.from(
          svg.querySelectorAll<SVGPathElement>(".journey-base-path")
        );

        const activePaths = Array.from(
          svg.querySelectorAll<SVGPathElement>(".journey-active-path")
        );

        const dot = svg.querySelector<SVGCircleElement>(".journey-moving-dot");

        const dotHalo = svg.querySelector<SVGCircleElement>(
          ".journey-moving-halo"
        );

        /* ==========================================
           RESPONSIVE PATH POSITIONING
        ========================================== */

        const drawPaths = () => {
          const stageRect = stage.getBoundingClientRect();

          if (!stageRect.width || !stageRect.height) return;

          svg.setAttribute(
            "viewBox",
            `0 0 ${stageRect.width} ${stageRect.height}`
          );

          const points = checkpoints.map((checkpoint) => {
            const rect = checkpoint.getBoundingClientRect();

            return {
              x: rect.left - stageRect.left + rect.width / 2,
              y: rect.top - stageRect.top + rect.height / 2,
            };
          });

          activePaths.forEach((path, index) => {
            if (!points[index] || !points[index + 1]) return;

            const pathData = createPath(
              points[index],
              points[index + 1],
              desktop,
              index
            );

            path.setAttribute("d", pathData);
            basePaths[index]?.setAttribute("d", pathData);
          });
        };

        drawPaths();

        /* Recalculate When Layout Changes */

        const observer = new ResizeObserver(() => {
          drawPaths();
        });

        observer.observe(stage);

        checkpoints.forEach((checkpoint) => {
          observer.observe(checkpoint);
        });

        /* ==========================================
           REDUCED MOTION
        ========================================== */

        if (reducedMotion) {
          gsap.set(activePaths, {
            strokeDasharray: 1,
            strokeDashoffset: 0,
          });

          gsap.set(icons, {
            backgroundColor: "#181818",
            color: "#ffffff",
          });

          gsap.set(contents, {
            opacity: 1,
            y: 0,
          });

          return () => observer.disconnect();
        }

        /* ==========================================
           INITIAL ANIMATION STATES
        ========================================== */

        gsap.set(activePaths, {
          strokeDasharray: 1,
          strokeDashoffset: 1,
        });

        gsap.set(icons, {
          backgroundColor: "#ffffff",
          color: "#8c8c8c",
          scale: 0.88,
        });

        gsap.set(contents, {
          opacity: 0,
          y: 15,
        });

        gsap.set(numbers, {
          opacity: 0,
          scale: 0.6,
        });

        gsap.set(rings, {
          opacity: 0,
          scale: 0.8,
        });

        if (dot && dotHalo) {
          gsap.set([dot, dotHalo], {
            opacity: 0,
          });
        }

        /* ==========================================
           GSAP MASTER TIMELINE
        ========================================== */

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: desktop ? "top 78%" : "top 82%",
            once: true,
            invalidateOnRefresh: true,
          },
        });

        checkpoints.forEach((_, index) => {
          const startTime = index * 0.85;

          const icon = icons[index];
          const content = contents[index];
          const number = numbers[index];
          const ring = rings[index];

          const path = activePaths[index];

          /* Activate Checkpoint */

          timeline.to(
            icon,
            {
              backgroundColor: "#181818",
              color: "#ffffff",
              scale: 1,
              duration: 0.48,
              ease: "back.out(1.8)",
            },
            startTime
          );

          /* Silver Outer Ring */

          timeline.to(
            ring,
            {
              scale: 1,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
            },
            startTime
          );

          /* Step Number */

          timeline.to(
            number,
            {
              opacity: 1,
              scale: 1,
              duration: 0.4,
              ease: "back.out(2)",
            },
            startTime + 0.08
          );

          /* Content Reveal */

          timeline.to(
            content,
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            startTime + 0.12
          );

          /* ==========================================
             DRAW CONNECTION TO NEXT STEP
          ========================================== */

          if (path && dot && dotHalo) {
            const progress = {
              value: 0,
            };

            timeline.to(
              path,
              {
                strokeDashoffset: 0,
                duration: 0.75,
                ease: "power1.inOut",
              },
              startTime + 0.15
            );

            /* Traveling Indicator */

            timeline.to(
              [dot, dotHalo],
              {
                opacity: 1,
                duration: 0.08,
              },
              startTime + 0.15
            );

            timeline.to(
              progress,
              {
                value: 1,
                duration: 0.75,
                ease: "power1.inOut",

                onUpdate: () => {
                  const length = path.getTotalLength();

                  const point = path.getPointAtLength(length * progress.value);

                  dot.setAttribute("cx", String(point.x));
                  dot.setAttribute("cy", String(point.y));

                  dotHalo.setAttribute("cx", String(point.x));
                  dotHalo.setAttribute("cy", String(point.y));
                },
              },
              startTime + 0.15
            );
          }
        });

        /* Hide Dot At Final Checkpoint */

        if (dot && dotHalo) {
          timeline.to(
            [dot, dotHalo],
            {
              opacity: 0,
              duration: 0.2,
            },
            (steps.length - 1) * 0.85
          );
        }

        return () => {
          observer.disconnect();
        };
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative isolate overflow-hidden px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* ==========================================
          SOFT SILVER BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-b from-white via-[#f6f6f6] to-white"
      />

      {/* Ambient Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse 60% 55% at 50% 55%,
              rgba(255,255,255,0.95) 0%,
              transparent 100%
            )
          `,
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* ==========================================
            SECTION HEADER
        ========================================== */}

        <header
          data-aos="fade-up"
          className="mx-auto mb-10 max-w-3xl text-center lg:mb-14"
        >
          <h2 id="how-it-works-title" className="section-heading">
            How It Works
          </h2>

          <p className="mx-auto mt-3 font-sans text-md text-muted sm:text-base md:text-xl">
            From order to doorstep.
          </p>
        </header>

        {/* ==========================================
            INTERACTIVE JOURNEY
        ========================================== */}

        <div
          ref={stageRef}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          {/* ==========================================
              RESPONSIVE SVG CONNECTIONS
          ========================================== */}

          <svg
            ref={svgRef}
            aria-hidden="true"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
          >
            {/* Inactive Silver Paths */}
            {steps.slice(0, -1).map((step) => (
              <path
                key={`base-${step.number}`}
                className="journey-base-path"
                fill="none"
                stroke="#cccccc"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Active Graphite Paths */}
            {steps.slice(0, -1).map((step) => (
              <path
                key={`active-${step.number}`}
                className="journey-active-path"
                fill="none"
                stroke="#353535"
                strokeWidth="1.6"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="1"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {/* Moving Halo */}
            <circle
              className="journey-moving-halo"
              r="10"
              fill="#181818"
              fillOpacity="0.12"
              opacity="0"
            />

            {/* Moving Dot */}
            <circle
              className="journey-moving-dot"
              r="4.5"
              fill="#181818"
              opacity="0"
            />
          </svg>

          {/* ==========================================
              JOURNEY STEPS
          ========================================== */}

          <ol className="relative z-10 grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-5 lg:gap-0">
            {steps.map((step, index) => {
              const Icon = step.icon;

              const isUpper = index % 2 === 0;

              return (
                <li
                  key={step.number}
                  className={`group relative flex min-w-0 items-center gap-5 sm:gap-7 lg:flex-col lg:justify-center lg:gap-0 ${
                    isUpper ? "lg:pb-24" : "lg:flex-col-reverse lg:pt-24"
                  }`}
                >
                  {/* ==========================================
                      STEP CHECKPOINT
                  ========================================== */}

                  <div className="journey-checkpoint relative flex size-[68px] shrink-0 items-center justify-center sm:size-20 lg:size-[92px] xl:size-[100px]">
                    {/* Outer Silver Edge */}
                    <div
                      aria-hidden="true"
                      className="journey-ring absolute inset-0 rounded-full border border-secondary/60 bg-linear-to-br from-white via-[#f5f5f5] to-[#e6e6e6] shadow-[0_5px_18px_rgba(0,0,0,0.05)]"
                    />

                    {/* Inner Icon */}
                    <div className="journey-icon relative z-10 flex size-[54px] items-center justify-center rounded-full bg-primary text-white shadow-[0_4px_12px_rgba(0,0,0,0.13)] sm:size-[64px] lg:size-[74px] xl:size-[80px]">
                      <Icon
                        strokeWidth={1.45}
                        aria-hidden="true"
                        className="size-6 transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110 sm:size-7 lg:size-[31px] xl:size-[34px]"
                      />
                    </div>

                    {/* Step Number */}
                    <span
                      aria-hidden="true"
                      className="journey-number absolute -top-1 -right-1 z-20 flex size-6 items-center justify-center rounded-full border border-black/[0.08] bg-white font-heading text-[10px] font-semibold text-primary shadow-[0_3px_10px_rgba(0,0,0,0.08)] sm:size-7 lg:top-0 lg:right-0 lg:size-[30px] lg:text-[11px]"
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* ==========================================
                      STEP INFORMATION
                  ========================================== */}

                  <div
                    className={`journey-content relative min-w-0 flex-1 text-left lg:flex-none lg:px-3 lg:text-center xl:px-5 ${
                      isUpper ? "lg:mt-6" : "lg:mb-6"
                    }`}
                  >
                    {/* Title */}
                    <h3 className="font-heading text-[16px] leading-[1.25] font-semibold tracking-[-0.025em] text-primary normal-case sm:text-lg lg:text-[17px] xl:text-[19px]">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 max-w-[280px] font-sans text-[13px] leading-[1.65] text-muted sm:text-sm lg:mx-auto lg:max-w-[205px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
