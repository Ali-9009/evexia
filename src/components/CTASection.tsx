import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="relative mx-auto max-w-7xl">
        {/* ==========================================
            MAIN CTA BANNER
        ========================================== */}

        <div
          data-aos="fade-up"
          className="evexia-cta relative isolate grid min-h-[450px] grid-cols-1 items-center overflow-hidden rounded-[28px] border border-black/[0.075] bg-[#f3f3f3] sm:rounded-[36px] lg:grid-cols-[52%_48%] lg:rounded-[44px]"
        >
          {/* Silver Studio Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background: `
                radial-gradient(
                  ellipse 55% 100% at 75% 45%,
                  #ffffff 0%,
                  transparent 85%
                ),
                linear-gradient(
                  115deg,
                  #e9e9e9 0%,
                  #f5f5f5 35%,
                  #fafafa 60%,
                  #e5e5e5 100%
                )
              `,
            }}
          />

          {/* Oversized Brand Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 left-1/2 -z-10 -translate-x-1/2 select-none lg:-bottom-7"
          >
            <span className="block font-heading text-[24vw] leading-none font-medium tracking-[-0.065em] whitespace-nowrap text-black/[0.035] lg:text-[clamp(10rem,18vw,16rem)]">
              EVEXIA
            </span>
          </div>

          {/* ==========================================
              LEFT CONTENT
          ========================================== */}

          <div className="relative z-20 flex flex-col items-center px-5 pt-12 text-center sm:px-10 sm:pt-16 lg:items-start lg:px-0 lg:py-20 lg:pl-14 lg:text-left xl:pl-20">
            {/* Heading */}
            <h2
              id="cta-heading"
              data-aos="fade-up"
              data-aos-delay="150"
              className="font-heading text-[clamp(1.9rem,7vw,3rem)] leading-[1.12] font-medium tracking-[0.015em] text-primary uppercase lg:text-[clamp(2.5rem,3.7vw,3.75rem)]"
            >
              <span className="block">Advance Your</span>

              <span className="block">Research.</span>
            </h2>

            {/* Description */}
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className="mt-5 max-w-[415px] font-sans text-sm leading-[1.7] text-muted sm:text-base lg:text-[17px]"
            >
              Explore our research peptides and discover the laboratory
              documentation behind every compound.
            </p>

            {/* CTA Buttons */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4 lg:justify-start"
            >
              <Link href="/shop" className="btn-primary">
                Shop Collection
                <ShoppingBag aria-hidden="true" />
              </Link>

              <Link href="/coa" className="btn-secondary">
                Lab Reports
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* ==========================================
              RIGHT PRODUCT COMPOSITION
          ========================================== */}

          <div className="relative isolate mt-5 h-[300px] w-full sm:h-[390px] lg:mt-0 lg:h-full lg:min-h-[460px]">
            {/* Ambient Lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 blur-[60px]"
            />

            {/* ==========================================
                LARGE BACKGROUND CRYSTAL
            ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-[53%] z-0 aspect-square w-[74%] max-w-[430px] -translate-x-1/2 -translate-y-1/2 select-none"
            >
              <div className="cta-crystal-main relative size-full">
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 75vw, 430px"
                  className="object-contain opacity-65"
                />
              </div>
            </div>

            {/* ==========================================
                BACK VIAL
            ========================================== */}

            <div className="pointer-events-none absolute top-[12%] left-[46%] z-[2] h-[74%] w-[42%] rotate-[18deg] select-none sm:left-[47%] lg:top-[10%] lg:h-[80%]">
              <div className="cta-vial-back relative size-full">
                <Image
                  src="/prod-pngs/bpc.png"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 45vw, 280px"
                  className="object-contain drop-shadow-[0_15px_18px_rgba(0,0,0,0.15)]"
                />
              </div>
            </div>

            {/* ==========================================
                FRONT VIAL
            ========================================== */}

            <div className="pointer-events-none absolute top-[3%] left-[16%] z-[4] h-[90%] w-[50%] -rotate-[14deg] select-none sm:left-[18%] lg:top-[2%] lg:h-[94%]">
              <div className="cta-vial-front relative size-full">
                <Image
                  src="/prod-pngs/ipa.png"
                  alt="EVEXIA Research Peptides"
                  fill
                  sizes="(max-width: 640px) 50vw, 330px"
                  className="object-contain drop-shadow-[0_20px_24px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>

            {/* ==========================================
                FLOATING CRYSTAL BUBBLES
            ========================================== */}

            {/* Top Right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[8%] right-[2%] z-[3] aspect-square w-[23%] select-none lg:-top-[12%]"
            >
              <div className="cta-bubble-one relative size-full">
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="150px"
                  className="object-contain opacity-85"
                />
              </div>
            </div>

            {/* Bottom Right — Cropped */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-[9%] -bottom-[18%] z-[5] aspect-square w-[38%] select-none"
            >
              <div className="cta-bubble-two relative size-full">
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="230px"
                  className="object-contain opacity-90"
                />
              </div>
            </div>

            {/* Upper Left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[8%] left-[5%] z-[3] aspect-square w-[13%] select-none"
            >
              <div className="cta-bubble-two relative size-full">
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="85px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Lower Left */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[8%] left-[1%] z-[5] aspect-square w-[17%] select-none"
            >
              <div className="cta-bubble-one relative size-full">
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="110px"
                  className="object-contain opacity-85"
                />
              </div>
            </div>

            {/* Small Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[49%] right-[6%] z-[5] aspect-square w-[7%] select-none"
            >
              <div className="cta-bubble-two relative size-full">
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="45px"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Ground Shadow */}
            <div
              aria-hidden="true"
              className="cta-ground-shadow pointer-events-none absolute bottom-[5%] left-1/2 h-5 w-[48%] -translate-x-1/2 rounded-[100%] bg-black/15 blur-[18px]"
            />
          </div>
        </div>
      </div>

      {/* ==========================================
          FLOATING PRODUCT ANIMATIONS
      ========================================== */}

      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .evexia-cta .cta-vial-front {
            animation: evexia-cta-front 7s ease-in-out infinite;
          }

          .evexia-cta .cta-vial-back {
            animation: evexia-cta-back 8s ease-in-out infinite;
          }

          .evexia-cta .cta-crystal-main {
            animation: evexia-cta-crystal 12s ease-in-out infinite;
          }

          .evexia-cta .cta-bubble-one {
            animation: evexia-cta-bubble-one 8s ease-in-out infinite;
          }

          .evexia-cta .cta-bubble-two {
            animation: evexia-cta-bubble-two 10s ease-in-out infinite;
          }

          .evexia-cta .cta-ground-shadow {
            animation: evexia-cta-shadow 7s ease-in-out infinite;
          }

          /* Front Product */

          @keyframes evexia-cta-front {
            0%,
            100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(-3px, -13px, 0) rotate(2deg);
            }
          }

          /* Back Product */

          @keyframes evexia-cta-back {
            0%,
            100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(5px, 10px, 0) rotate(-3deg);
            }
          }

          /* Main Crystal */

          @keyframes evexia-cta-crystal {
            0%,
            100% {
              transform: scale(1) rotate(0deg);
            }

            50% {
              transform: scale(1.035) rotate(5deg);
            }
          }

          /* Floating Bubbles */

          @keyframes evexia-cta-bubble-one {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(6px, -15px, 0);
            }
          }

          @keyframes evexia-cta-bubble-two {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(-7px, 12px, 0);
            }
          }

          /* Floating Shadow */

          @keyframes evexia-cta-shadow {
            0%,
            100% {
              opacity: 0.8;
              scale: 1;
            }

            50% {
              opacity: 0.5;
              scale: 0.85;
            }
          }
        }
      `}</style>
    </section>
  );
}
