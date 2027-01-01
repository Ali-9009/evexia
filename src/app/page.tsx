import Image from "next/image";
import Link from "next/link";

import CardSlider from "@/components/CardSlider";
import CTASection from "@/components/CTASection";
import Faqs from "@/components/Faqs";
import Hero from "@/components/Hero";
import HowItWork from "@/components/HowItWork";
import ProductGrid from "@/components/ProductGrid";
import USShippingCoverage from "@/components/shipping/USShippingCoverage";
import WhyChooseUs from "@/components/WhyChooseUs";
import LaboratoryTransparency from "@/components/LaboratoryTransparency";
import BenefitsMarquee from "@/components/BenefitsMarquee";
import HomeHero from "@/components/HomeHero";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  FileCheck2,
} from "lucide-react";
import SameDayDispatch from "@/components/SameDayDispatch";
import ShippingStory from "@/components/ShippingStory";

const researchHighlights = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Verified Purity",
    description: "Analytical testing for compound purity.",
  },
  {
    number: "02",
    icon: FlaskConical,
    title: "Independent Testing",
    description: "Third-party laboratory analysis.",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "Full Transparency",
    description: "Access available batch-specific COAs.",
  },
];

export default function HomePage() {
  return (
    <main>
      <HomeHero />

      <BenefitsMarquee />

      <ProductGrid />

      <WhyChooseUs />

      <section
        aria-labelledby="research-banner-heading"
        className="relative isolate w-full overflow-hidden px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        {/* ==========================================
      MAIN CONTAINER
  ========================================== */}

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-16 xl:gap-24">
          {/* ==========================================
        LEFT — RESEARCH CONTENT
    ========================================== */}

          <div className="relative z-10 min-w-0">
            {/* Heading */}

            <h2
              id="research-banner-heading"
              data-aos="fade-up"
              data-aos-delay="50"
              className="section-heading"
            >
              Precision
              <span className="block text-[#797979]">In Every Vial.</span>
            </h2>

            {/* Description */}

            <p
              data-aos="fade-up"
              data-aos-delay="100"
              className="mt-4 max-w-[460px] font-sans text-md leading-[1.7] text-muted sm:text-base lg:mt-5 md:text-xl"
            >
              Research peptides with documented purity, independent testing, and
              accessible laboratory reports.
            </p>

            {/* ==========================================
          RESEARCH HIGHLIGHTS
      ========================================== */}

            <div className="mt-7 max-w-[510px] border-t border-black/10 lg:mt-9">
              {researchHighlights.map(
                ({ number, icon: Icon, title, description }, index) => (
                  <div
                    key={title}
                    data-aos="fade-up"
                    data-aos-delay={150 + index * 70}
                  >
                    <div className="group relative flex items-center gap-3.5 border-b border-black/10 py-4 sm:gap-5 sm:py-5">
                      {/* Silver Icon */}

                      <div className="relative flex size-11 shrink-0 items-center justify-center rounded-full border border-black/[0.065] bg-linear-to-br from-white via-[#fafafa] to-[#e9e9e9] shadow-[0_3px_10px_rgba(0,0,0,0.04),inset_0_1px_2px_rgba(255,255,255,0.95)] transition-all duration-500 group-hover:border-black/15 group-hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)] sm:size-[52px]">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.45}
                          className="size-[21px] text-primary transition-transform duration-500 ease-out motion-safe:group-hover:scale-110 sm:size-6"
                        />
                      </div>

                      {/* Feature Information */}

                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading text-[15px] leading-snug font-semibold tracking-[-0.015em] text-primary sm:text-[17px]">
                          {title}
                        </h3>

                        <p className="mt-1 font-sans text-xs leading-relaxed text-muted sm:text-sm">
                          {description}
                        </p>
                      </div>

                      {/* Interactive Bottom Line */}

                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-linear-to-r from-primary via-secondary to-transparent transition-transform duration-700 ease-out motion-safe:group-hover:scale-x-100"
                      />
                    </div>
                  </div>
                )
              )}
            </div>

            {/* ==========================================
          CTA BUTTONS
      ========================================== */}

            <div
              data-aos="fade-up"
              data-aos-delay="350"
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 sm:gap-x-8 lg:mt-9"
            >
              <Link href="/shop" className="btn-primary">
                Shop Collection
                <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </Link>

              <Link
                href="/coa"
                className="group relative inline-flex items-center gap-2 py-2 font-heading text-[11px] font-semibold tracking-[0.045em] text-primary uppercase sm:text-xs"
              >
                Lab Reports
                <ArrowUpRight
                  size={17}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-primary/20"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                />
              </Link>
            </div>
          </div>

          {/* ==========================================
        RIGHT — PRODUCT COMPOSITION
    ========================================== */}

          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="relative isolate mx-auto w-full max-w-[600px] min-w-0"
          >
            {/* ==========================================
          AMBIENT SILVER GLOW
      ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[8%] -z-20 rounded-full bg-white blur-[75px]"
            />

            {/* ==========================================
          PRODUCT IMAGE
      ========================================== */}

            <figure className="group relative isolate aspect-square w-full overflow-hidden rounded-[26px] border border-black/[0.055] bg-[#f3f3f3] shadow-[0_12px_50px_rgba(0,0,0,0.055)] sm:rounded-[34px] lg:rounded-[40px]">
              <Image
                src="/assets-v/home-img.png"
                alt="EVEXIA research peptide collection"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1023px) 600px, 48vw"
                className="object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.055]"
              />

              {/* Fine Inner Edge */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/40"
              />

              {/* ==========================================
            FLOATING RESEARCH LABEL
        ========================================== */}

              <figcaption className="absolute right-4 bottom-4 z-10 sm:right-6 sm:bottom-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/60 bg-white/75 px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-xl sm:gap-3 sm:px-5 sm:py-3">
                  <FlaskConical
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-primary sm:size-[18px]"
                  />

                  <span className="font-heading text-[9px] font-medium tracking-[0.1em] whitespace-nowrap text-primary uppercase sm:text-[10px]">
                    Research Use Only
                  </span>
                </div>
              </figcaption>
            </figure>

            {/* ==========================================
          CRYSTAL BALL — BOTTOM LEFT
      ========================================== */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[5%] -left-[5%] z-20 aspect-square w-[17%] select-none sm:-left-[7%] lg:-bottom-[6%] lg:-left-[8%] lg:w-[20%]"
            >
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="(max-width: 640px) 75px, 120px"
                className="-rotate-45 object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.12)]"
              />
            </div>

            {/* Small Floating Crystal */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[17%] -left-[5%] z-20 aspect-square w-[5%] select-none"
            >
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="32px"
                className="rotate-90 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.08)]"
              />
            </div>
          </div>
        </div>
      </section>

      <CardSlider />

      <HowItWork />

      <SameDayDispatch />

      <USShippingCoverage />

      <ShippingStory showCutoff />

      <LaboratoryTransparency />

      <Faqs />

      <CTASection />
    </main>
  );
}
