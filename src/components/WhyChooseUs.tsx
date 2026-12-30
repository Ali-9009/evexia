"use client";

import {
  createElement,
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";

import Image from "next/image";
import Script from "next/script";

/* ==========================================
   EVEXIA FEATURES
========================================== */

const features = [
  {
    title: "99%+ Purity",
    description: "Analytically tested for verified purity.",
    icon: "/icons/content.json",
  },
  {
    title: "5X Quality Testing",
    description: "Five quality checks for every batch.",
    icon: "/icons/network.json",
  },
  {
    title: "US Lab Verified",
    description: "Independent testing with accessible COAs.",
    icon: "/icons/verified.json",
  },
  {
    title: "Same-Day Dispatch",
    description: "Fast processing on eligible orders.",
    icon: "/icons/truck.json",
  },
  {
    title: "Secure Delivery",
    description: "Protective packaging for every order.",
    icon: "/icons/globe.json",
  },
  {
    title: "24/7 Support",
    description: "Dedicated assistance around the clock.",
    icon: "/icons/support.json",
  },
];

/* ==========================================
   LIQUID ANIMATION CONFIG
========================================== */

const POINTS = 48;
const FRAMES = 32;

const directions = Array.from({ length: POINTS }, (_, index) => {
  const angle = (index / POINTS) * Math.PI * 2;

  return {
    angle,
    cos: Math.cos(angle),
    sin: Math.sin(angle),
  };
});

/* ==========================================
   FEATURE CARD
========================================== */

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[number];
  index: number;
}) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const liquidRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<Animation | null>(null);

  /* ==========================================
     CLEANUP
  ========================================== */

  useEffect(() => {
    return () => {
      animationRef.current?.cancel();
    };
  }, []);

  /* ==========================================
     LIQUID WATER HOVER
  ========================================== */

  function handlePointerEnter(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    const surface = surfaceRef.current;
    const liquid = liquidRef.current;

    if (!surface || !liquid) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      liquid.style.clipPath = "inset(0)";
      return;
    }

    /* Continue unfinished animation */

    const previous = animationRef.current;

    if (
      previous &&
      previous.playState !== "idle" &&
      Number(previous.currentTime) > 0
    ) {
      previous.updatePlaybackRate(1);

      if (previous.playState !== "finished") {
        previous.play();
      }

      return;
    }

    previous?.cancel();

    const rect = surface.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    /* Actual mouse entry coordinates */

    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));

    const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));

    /* Maximum coverage radius */

    const radius =
      Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y)) *
      1.18;

    /* Organic water movement */

    const phase = Math.random() * Math.PI * 2;

    const frequency = 3 + Math.floor(Math.random() * 3);

    const intensity = 0.18 + Math.random() * 0.1;

    function createLiquidShape(progress: number) {
      const envelope = Math.sin(Math.PI * progress);

      const points = directions.map(({ angle, cos, sin }) => {
        const wave =
          Math.sin(angle * frequency + phase + progress * 5) * intensity +
          Math.cos(angle * 3 - progress * 4 + phase) * 0.13 +
          Math.sin(angle * 7 + progress * 3 + phase) * 0.07;

        const distance = radius * progress * (1 + wave * envelope);

        const px = x + cos * distance;
        const py = y + sin * distance;

        return `${px.toFixed(1)}px ${py.toFixed(1)}px`;
      });

      return `polygon(${points.join(",")})`;
    }

    /* Generate liquid animation frames */

    const keyframes = Array.from({ length: FRAMES }, (_, frame) => ({
      clipPath: createLiquidShape(frame / (FRAMES - 1)),
    }));

    const animation = liquid.animate(keyframes, {
      duration: 900,
      easing: "cubic-bezier(0.42, 0.04, 0.22, 1)",
      fill: "both",
    });

    animation.onfinish = () => {
      if (animation.playbackRate < 0) {
        animation.cancel();

        if (animationRef.current === animation) {
          animationRef.current = null;
        }
      }
    };

    animationRef.current = animation;
  }

  /* ==========================================
     LIQUID RETRACTION
  ========================================== */

  function handlePointerLeave(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;

    const liquid = liquidRef.current;

    if (!liquid) return;

    liquid.style.removeProperty("clip-path");

    const animation = animationRef.current;

    if (!animation) return;

    if (Number(animation.currentTime) <= 0) {
      animation.cancel();
      animationRef.current = null;
      return;
    }

    animation.updatePlaybackRate(-1.65);
    animation.play();
  }

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 90}
      className="h-full min-w-0"
    >
      <article
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        className="evexia-feature-card group relative isolate h-full min-w-0"
      >
        {/* ==========================================
            FLOATING ICON
        ========================================== */}

        <div className="evexia-icon-position absolute top-0 left-1/2 z-20 -translate-x-1/2">
          <div className="evexia-icon-orb relative flex size-full items-center justify-center overflow-hidden rounded-full">
            {/* Inner Edge */}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] rounded-full border border-white/[0.09]"
            />

            {/* Animated Lordicon */}

            <div className="evexia-feature-lordicon relative z-10 flex size-[62%] items-center justify-center transition-transform duration-500 ease-out motion-safe:group-hover:scale-110">
              {createElement("lord-icon", {
                src: feature.icon,
                trigger: "loop",
                delay: String(2400 + index * 350),
                colors: "primary:#ffffff,secondary:#bcbcbc",
                "aria-hidden": "true",
                style: {
                  display: "block",
                  width: "100%",
                  height: "100%",
                },
              })}
            </div>
          </div>
        </div>

        {/* ==========================================
            SCULPTED CARD SURFACE
        ========================================== */}

        <div
          ref={surfaceRef}
          className="evexia-feature-surface relative isolate flex w-full flex-col items-center justify-center overflow-hidden text-center"
        >
          {/* Graphite Background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background: `
                linear-gradient(
                  145deg,
                  var(--color-primary-light) 0%,
                  var(--color-primary) 45%,
                  var(--color-primary-dark) 100%
                )
              `,
            }}
          />

          {/* Soft Surface Depth */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background: `
                radial-gradient(
                  ellipse 90% 80% at 50% 0%,
                  rgba(255,255,255,0.065),
                  transparent 85%
                )
              `,
            }}
          />

          {/* ==========================================
              DEFAULT WHITE CONTENT
          ========================================== */}

          <div className="evexia-feature-content relative z-[1]">
            <h3 className="font-heading text-[15px] leading-[1.25] font-semibold tracking-[-0.025em] text-white normal-case sm:text-[19px] lg:text-[22px] xl:text-[24px]">
              {feature.title}
            </h3>

            <p className="mx-auto mt-2 max-w-[260px] font-sans text-xs leading-[1.6] font-normal text-white/70 sm:mt-2.5 sm:text-sm lg:text-[15px]">
              {feature.description}
            </p>
          </div>

          {/* ==========================================
              LIQUID SILVER LAYER
          ========================================== */}

          <div
            ref={liquidRef}
            aria-hidden="true"
            className="evexia-feature-liquid pointer-events-none absolute inset-0 z-[2] flex flex-col items-center justify-center"
          >
            {/* Silver Liquid Background */}

            <div
              className="absolute inset-0 -z-10"
              style={{
                background: `
                  linear-gradient(
                    135deg,
                    color-mix(
                      in srgb,
                      var(--color-secondary) 65%,
                      white
                    ) 0%,
                    var(--color-secondary) 55%,
                    color-mix(
                      in srgb,
                      var(--color-secondary) 85%,
                      white
                    ) 100%
                  )
                `,
              }}
            />

            {/* Dark Content Revealed With Liquid */}

            <div className="evexia-feature-content relative">
              <span className="block font-heading text-[15px] leading-[1.25] font-semibold tracking-[-0.025em] text-primary normal-case sm:text-[19px] lg:text-[22px] xl:text-[24px]">
                {feature.title}
              </span>

              <span className="mx-auto mt-2 block max-w-[260px] font-sans text-xs leading-[1.6] font-normal text-primary/80 sm:mt-2.5 sm:text-sm lg:text-[15px]">
                {feature.description}
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

/* ==========================================
   WHY CHOOSE EVEXIA
========================================== */

export default function WhyChooseUs() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative isolate overflow-hidden px-4 sm:px-6 lg:px-8 "
    >
      <Script
        src="https://cdn.lordicon.com/lordicon.js"
        strategy="lazyOnload"
      />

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

        <header
          data-aos="fade-up"
          className="relative z-10 mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14"
        >
          <h2 id="why-title" className="section-heading">
            The EVEXIA Difference
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed text-muted sm:text-base lg:mt-4 md:text-xl">
            Verified purity. Independent testing. Reliable delivery.
          </p>
        </header>

        {/* ==========================================
            FEATURE GRID
        ========================================== */}

        <div className="relative isolate">
          {/* ==========================================
              DECORATIVE CRYSTAL — LEFT
          ========================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[20%] -left-[10%] -z-10 hidden aspect-square w-[16%] select-none xl:block"
          >
            <div className="evexia-grid-crystal relative size-full">
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="190px"
                className="object-contain opacity-65"
              />
            </div>
          </div>

          {/* ==========================================
              DECORATIVE CRYSTAL — RIGHT
          ========================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[7%] bottom-[8%] -z-10 hidden aspect-square w-[12%] select-none xl:block"
          >
            <div className="evexia-grid-crystal-alt relative size-full">
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="145px"
                className="rotate-45 object-contain opacity-70"
              />
            </div>
          </div>

          {/* ==========================================
              SIX FEATURE CARDS
          ========================================== */}

          <div className="relative z-10 grid grid-cols-2 auto-rows-fr gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8 xl:gap-x-7 xl:gap-y-9">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ==========================================
          COMPONENT STYLES
      ========================================== */}

      <style jsx global>{`
        /* ==========================================
           CARD DIMENSIONS
        ========================================== */

        .evexia-feature-card {
          --icon-size: 50px;
          --notch-radius: 30px;
          --card-radius: 19px;
          --card-offset: 25px;
          --content-top: 42px;
          --content-bottom: 24px;
          --content-inline: 12px;

          display: flex;
          flex-direction: column;
          padding-top: var(--card-offset);

          filter: drop-shadow(0 7px 12px rgba(0, 0, 0, 0.065));

          transition:
            transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.5s ease;
        }

        /* ==========================================
           RECESSED CIRCULAR CUTOUT
        ========================================== */

        .evexia-feature-surface {
          flex: 1;
          min-height: 150px;
          border-radius: var(--card-radius);

          -webkit-mask-image: radial-gradient(
            circle var(--notch-radius) at 50% 0%,
            transparent calc(100% - 1px),
            #000 100%
          );

          mask-image: radial-gradient(
            circle var(--notch-radius) at 50% 0%,
            transparent calc(100% - 1px),
            #000 100%
          );
        }

        /* ==========================================
           CARD CONTENT
        ========================================== */

        .evexia-feature-content {
          width: 100%;

          padding: var(--content-top) var(--content-inline)
            var(--content-bottom);
        }

        /* ==========================================
           FLOATING ICON POSITION
        ========================================== */

        .evexia-icon-position {
          width: var(--icon-size);
          height: var(--icon-size);
        }

        /* ==========================================
           GRAPHITE ICON ORB
        ========================================== */

        .evexia-icon-orb {
          background: linear-gradient(
            145deg,
            var(--color-primary-light),
            var(--color-primary) 55%,
            var(--color-primary-dark)
          );

          box-shadow:
            inset 0 1px 2px rgba(255, 255, 255, 0.18),
            0 5px 12px rgba(0, 0, 0, 0.12);

          transition:
            transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.5s ease;
        }

        /* ==========================================
           LORDICON
        ========================================== */

        .evexia-feature-lordicon lord-icon {
          display: block;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        /* ==========================================
           LIQUID SURFACE
        ========================================== */

        .evexia-feature-liquid {
          isolation: isolate;
          background-color: var(--color-secondary);

          clip-path: inset(0 100% 0 0);
        }

        /* ==========================================
           PREMIUM HOVER
        ========================================== */

        @media (hover: hover) and (pointer: fine) {
          .evexia-feature-card:hover {
            transform: translateY(-4px);

            filter: drop-shadow(0 13px 20px rgba(0, 0, 0, 0.1));
          }

          .evexia-feature-card:hover .evexia-icon-orb {
            transform: translateY(-3px) scale(1.045);

            box-shadow:
              inset 0 1px 3px rgba(255, 255, 255, 0.2),
              0 8px 18px rgba(0, 0, 0, 0.16);
          }
        }

        /* ==========================================
           TABLET
        ========================================== */

        @media (min-width: 640px) {
          .evexia-feature-card {
            --icon-size: 66px;
            --notch-radius: 39px;
            --card-radius: 25px;
            --card-offset: 33px;
            --content-top: 55px;
            --content-bottom: 32px;
            --content-inline: 24px;
          }

          .evexia-feature-surface {
            min-height: 175px;
          }
        }

        /* ==========================================
           DESKTOP
        ========================================== */

        @media (min-width: 1024px) {
          .evexia-feature-card {
            --icon-size: 74px;
            --notch-radius: 44px;
            --card-radius: 30px;
            --card-offset: 37px;
            --content-top: 62px;
            --content-bottom: 38px;
            --content-inline: 30px;
          }

          .evexia-feature-surface {
            min-height: 195px;
          }
        }

        /* ==========================================
           LARGE DESKTOP
        ========================================== */

        @media (min-width: 1280px) {
          .evexia-feature-card {
            --icon-size: 80px;
            --notch-radius: 47px;
            --card-radius: 32px;
            --card-offset: 40px;
            --content-top: 68px;
            --content-bottom: 42px;
            --content-inline: 35px;
          }

          .evexia-feature-surface {
            min-height: 205px;
          }
        }

        /* ==========================================
           CRYSTAL FLOATING ANIMATION
        ========================================== */

        @media (prefers-reduced-motion: no-preference) {
          .evexia-grid-crystal {
            animation: evexia-grid-float 7s ease-in-out infinite;
          }

          .evexia-grid-crystal-alt {
            animation: evexia-grid-float-alt 8s ease-in-out infinite;
          }

          @keyframes evexia-grid-float {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(-5px, -14px, 0);
            }
          }

          @keyframes evexia-grid-float-alt {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(6px, 11px, 0);
            }
          }
        }

        /* ==========================================
           REDUCED MOTION
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .evexia-feature-card,
          .evexia-feature-card:hover,
          .evexia-icon-orb,
          .evexia-feature-card:hover .evexia-icon-orb {
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
