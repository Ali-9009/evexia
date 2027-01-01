import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

/* ==========================================
   DECORATIVE CONTOUR LINES
========================================== */

function ContourLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 350"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {Array.from({ length: 16 }, (_, index) => (
        <path
          key={index}
          d={`
            M -60 ${35 + index * 12}
            C
              85 ${-65 + index * 15},
              150 ${270 + index * 8},
              295 ${155 + index * 11}
            S
              465 ${65 + index * 14},
              620 ${220 + index * 10}
          `}
          stroke="currentColor"
          strokeWidth="0.7"
          strokeOpacity={0.15 + index * 0.025}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/* ==========================================
   FLOATING CRYSTAL
========================================== */

function HeroCrystal({
  className,
  sizes,
  duration = 8,
  delay = 0,
  rotation = 0,
}: {
  className: string;
  sizes: string;
  duration?: number;
  delay?: number;
  rotation?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-square select-none ${className}`}
    >
      <div
        className="evexia-hero-crystal relative size-full"
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      >
        <Image
          src="/assets-v/crystal.png"
          alt=""
          fill
          sizes={sizes}
          draggable={false}
          className="object-contain"
          style={{
            transform: `rotate(${rotation}deg)`,
          }}
        />
      </div>
    </div>
  );
}

/* ==========================================
   PAGE HERO
========================================== */

export default function PageHero({
  title,
  highlight,
  description,
  breadcrumb,
  isPolicy = false,
}: {
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: string;
  isPolicy?: boolean;
}) {
  return (
    <header className="relative isolate w-full overflow-hidden bg-[#f5f5f5]">
      {/* ==========================================
          PEARL SILVER BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30"
        style={{
          background: `
            radial-gradient(
              ellipse 55% 100% at 50% 45%,
              #ffffff 0%,
              rgba(255,255,255,0.65) 45%,
              transparent 100%
            ),
            linear-gradient(
              120deg,
              #eeeeee 0%,
              #f7f7f7 30%,
              #fafafa 50%,
              #f5f5f5 75%,
              #eeeeee 100%
            )
          `,
        }}
      />

      {/* ==========================================
          SCIENTIFIC CONTOUR LINES
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 overflow-hidden"
      >
        {/* Left Contours */}

        <div
          className="absolute top-[35%] -left-[12%] w-[55%] -rotate-12 text-[#909090] opacity-20 sm:-left-[8%] sm:w-[47%] lg:w-[40%]"
          style={{
            maskImage: "linear-gradient(to right, black 25%, transparent 100%)",
          }}
        >
          <ContourLines className="h-auto w-full" />
        </div>

        {/* Right Contours */}

        <div
          className="absolute top-[22%] -right-[12%] w-[55%] rotate-12 text-[#909090] opacity-20 sm:-right-[8%] sm:w-[47%] lg:w-[40%]"
          style={{
            maskImage: "linear-gradient(to left, black 25%, transparent 100%)",
          }}
        >
          <ContourLines className="h-auto w-full -scale-x-100" />
        </div>
      </div>

      {/* ==========================================
          LEFT CRYSTAL COMPOSITION
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Large Cropped Crystal */}

        <HeroCrystal
          className="bottom-[-12%] left-[-18%] w-[36%] max-w-[340px] opacity-65 sm:bottom-[-22%] sm:left-[-10%] sm:w-[29%] lg:bottom-[-35%] lg:left-[-5%] lg:w-[24%] lg:opacity-85 2xl:left-[1%]"
          sizes="(max-width: 640px) 150px, 340px"
          duration={9}
          delay={-2}
          rotation={-25}
        />

        {/* Medium Floating Crystal */}

        <HeroCrystal
          className="top-[36%] left-[4%] w-[7%] max-w-[76px] opacity-65 sm:left-[12%] sm:w-[6%] lg:top-[33%] lg:left-[17%] lg:opacity-85"
          sizes="76px"
          duration={7}
          delay={-3}
          rotation={35}
        />

        {/* Small Crystal */}

        <HeroCrystal
          className="bottom-[20%] left-[18%] hidden w-[2.4%] max-w-[32px] opacity-70 sm:block lg:left-[24%]"
          sizes="32px"
          duration={6}
          delay={-1}
          rotation={65}
        />

        {/* Tiny Crystal */}

        <HeroCrystal
          className="top-[48%] left-[25%] hidden w-[1.1%] max-w-[17px] opacity-60 lg:block"
          sizes="17px"
          duration={5}
          delay={-2}
        />
      </div>

      {/* ==========================================
          RIGHT CRYSTAL COMPOSITION
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Large Cropped Crystal */}

        <HeroCrystal
          className="top-[24%] -right-[18%] w-[34%] max-w-[325px] opacity-60 sm:top-[18%] sm:-right-[9%] sm:w-[28%] lg:top-[13%] lg:-right-[5%] lg:w-[22%] lg:opacity-80 2xl:right-[1%]"
          sizes="(max-width: 640px) 145px, 325px"
          duration={10}
          delay={-4}
          rotation={45}
        />

        {/* Medium Crystal */}

        <HeroCrystal
          className="right-[9%] bottom-[8%] w-[8%] max-w-[90px] opacity-75 sm:right-[16%] sm:w-[7%] lg:right-[18%] lg:bottom-[6%]"
          sizes="90px"
          duration={7.5}
          delay={-2.5}
          rotation={-35}
        />

        {/* Small Crystal */}

        <HeroCrystal
          className="top-[38%] right-[17%] hidden w-[2.8%] max-w-[38px] opacity-75 sm:block lg:right-[23%]"
          sizes="38px"
          duration={6}
          delay={-1.5}
          rotation={90}
        />

        {/* Tiny Crystal */}

        <HeroCrystal
          className="right-[26%] bottom-[23%] hidden w-[1.3%] max-w-[20px] opacity-60 lg:block"
          sizes="20px"
          duration={5.5}
          delay={-3}
        />
      </div>

      {/* ==========================================
          CENTER CONTENT PROTECTION
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5]"
        style={{
          background: `
            radial-gradient(
              ellipse 44% 75% at 50% 58%,
              rgba(255,255,255,0.85) 0%,
              rgba(255,255,255,0.5) 55%,
              transparent 100%
            )
          `,
        }}
      />

      {/* ==========================================
          PAGE CONTENT
      ========================================== */}

      <div
        className={`relative z-10 mx-auto flex w-full flex-col items-center px-5 text-center sm:px-8 lg:px-10 ${
          isPolicy
            ? "max-w-[76rem] pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14"
            : "max-w-7xl pt-28 pb-12 sm:pt-32 sm:pb-14 lg:pt-40 lg:pb-20"
        }`}
      >
        {/* ==========================================
            BREADCRUMB
        ========================================== */}

        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="evexia-page-breadcrumb mb-5 flex max-w-full items-center justify-center gap-3 sm:mb-6"
          >
            {/* Left Silver Line */}

            <span
              aria-hidden="true"
              className="h-px w-7 shrink-0 bg-linear-to-r from-transparent to-black/25 sm:w-11"
            />

            {/* Breadcrumb Links */}

            <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">
              <Link
                href="/"
                className="shrink-0 font-heading text-[10px] font-medium tracking-[0.12em] text-muted uppercase transition-colors duration-300 hover:text-primary sm:text-[11px]"
              >
                Home
              </Link>

              <ChevronRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-3 shrink-0 text-black/40 sm:size-3.5"
              />

              <span
                aria-current="page"
                className="truncate font-heading text-[10px] font-semibold tracking-[0.12em] text-primary uppercase sm:text-[11px]"
              >
                {breadcrumb}
              </span>
            </div>

            {/* Right Silver Line */}

            <span
              aria-hidden="true"
              className="h-px w-7 shrink-0 bg-linear-to-l from-transparent to-black/25 sm:w-11"
            />
          </nav>
        )}

        {/* ==========================================
            MAIN PAGE HEADING
        ========================================== */}

        <h1
          className={`evexia-page-heading max-w-[900px] font-heading leading-[1.1] font-medium tracking-[0.015em] text-balance text-primary uppercase [overflow-wrap:anywhere] ${
            isPolicy
              ? "text-[clamp(1.75rem,4vw,3.25rem)]"
              : "text-[clamp(2rem,4.5vw,4rem)]"
          }`}
        >
          {title}

          {highlight && (
            <>
              {" "}
              <span className="bg-linear-to-br from-[#909090] via-[#606060] to-[#333333] bg-clip-text text-transparent">
                {highlight}
              </span>
            </>
          )}
        </h1>

        {/* ==========================================
            DESCRIPTION
        ========================================== */}

        {description && (
          <p className="evexia-page-description mt-4 max-w-[580px] font-sans text-sm leading-[1.65] font-normal text-pretty text-muted sm:text-base lg:mt-5 lg:text-[17px]">
            {description}
          </p>
        )}
      </div>

      {/* ==========================================
          BOTTOM SILVER EDGE
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-black/10 to-transparent"
      />

      {/* ==========================================
          ANIMATIONS
      ========================================== */}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .evexia-hero-crystal {
            animation-name: evexia-crystal-drift;
            animation-timing-function: ease-in-out;
            animation-iteration-count: infinite;
          }

          .evexia-page-breadcrumb {
            animation: evexia-page-reveal
              0.75s cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          .evexia-page-heading {
            animation: evexia-page-reveal
              0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
          }

          .evexia-page-description {
            animation: evexia-page-reveal
              0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
          }

          @keyframes evexia-page-reveal {
            from {
              opacity: 0;
              transform: translate3d(0, 18px, 0);
            }

            to {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }

          @keyframes evexia-crystal-drift {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            35% {
              transform: translate3d(3px, -7px, 0);
            }

            65% {
              transform: translate3d(-3px, -12px, 0);
            }
          }
        }
      `}</style>
    </header>
  );
}
