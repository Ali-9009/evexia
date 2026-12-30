"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

/* ==========================================
   EVEXIA FAQ DATA
========================================== */

const faqs = [
  {
    question: "What are EVEXIA peptides intended for?",
    answer:
      "All EVEXIA peptides are supplied exclusively for laboratory research and scientific investigation. They are not intended for human or animal consumption, medical treatment, or therapeutic use.",
  },
  {
    question: "Where can I find laboratory testing reports?",
    answer: (
      <>
        Visit our{" "}
        <Link
          href="/coa"
          className="font-semibold text-primary underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary-dark"
        >
          COA Library
        </Link>{" "}
        to explore available Certificates of Analysis and batch-specific
        laboratory documentation.
      </>
    ),
  },
  {
    question: "Do you offer discounts on bulk orders?",
    answer:
      "Yes. Save 5% on 2–4 vials, 9% on 5–9 vials, and 15% on orders of 10 or more vials. Available bundle options are displayed on individual product pages.",
  },
  {
    question: "How can I track my order?",
    answer: (
      <>
        Once your order has been dispatched, you can visit our{" "}
        <Link
          href="/track-order"
          className="font-semibold text-primary underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary-dark"
        >
          tracking page
        </Link>{" "}
        to follow your shipment. Delivery times depend on your location and
        selected shipping service.
      </>
    ),
  },
  {
    question: "How should research peptides be stored?",
    answer:
      "Storage requirements vary by compound. Refer to the corresponding product documentation for specific laboratory storage and handling conditions.",
  },
  {
    question: "What if I have an issue with my order?",
    answer: (
      <>
        Please{" "}
        <Link
          href="/contact"
          className="font-semibold text-primary underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary-dark"
        >
          contact our support team
        </Link>{" "}
        with your order number and relevant details. Our team will review your
        concern and assist you in accordance with our store policies.
      </>
    ),
  },
];

/* ==========================================
   FAQ ACCORDION ITEM
========================================== */

function FAQItem({
  faq,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();

  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  return (
    <article
      className={`group relative overflow-hidden rounded-[18px] border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:rounded-[22px] ${
        isOpen
          ? "border-black/10 bg-[#f5f5f5]"
          : "border-black/[0.08] bg-white hover:border-secondary hover:bg-[#fafafa]"
      }`}
    >
      {/* ==========================================
          QUESTION
      ========================================== */}

      <h3 className="normal-case">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary sm:px-6 sm:py-5 lg:px-7"
        >
          {/* Question Text */}
          <span className="min-w-0 flex-1 font-heading text-[14px] leading-[1.45] font-medium tracking-[-0.015em] text-primary normal-case sm:text-[16px] lg:text-[17px]">
            {faq.question}
          </span>

          {/* Animated Plus / Minus */}
          <span
            aria-hidden="true"
            className={`relative flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out sm:size-11 ${
              isOpen
                ? "border-primary bg-primary text-white"
                : "border-black/[0.08] bg-[#f5f5f5] text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-white"
            }`}
          >
            {/* Horizontal Line */}
            <span className="absolute h-[1.5px] w-3.5 rounded-full bg-current sm:w-4" />

            {/* Vertical Line */}
            <span
              className={`absolute h-[1.5px] w-3.5 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:w-4 ${
                isOpen ? "rotate-0" : "rotate-90"
              }`}
            />
          </span>
        </button>
      </h3>

      {/* ==========================================
          ANIMATED ANSWER
      ========================================== */}

      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-4 pb-5 sm:px-6 sm:pb-6 lg:px-7 lg:pb-7">
            {/* Fine Divider */}
            <div className="mb-4 h-px w-full bg-linear-to-r from-black/10 via-black/[0.07] to-transparent" />

            {/* Answer Text */}
            <p className="max-w-[760px] font-sans text-[13px] leading-[1.8] font-normal tracking-normal text-muted normal-case sm:pr-12 sm:text-[15px]">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ==========================================
   FAQ SECTION
========================================== */

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden bg-white px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20"
    >
      {/* Soft Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-b from-white via-[#fafafa] to-white"
      />

      {/* ==========================================
        FLOATING CRYSTAL DECORATIONS
    ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-[1800px] select-none"
      >
        {/* Large Left Crystal */}
        <div className="absolute top-[12%] -left-[75px] size-[130px] opacity-20 sm:-left-[100px] sm:size-[220px] sm:opacity-35 lg:-left-[130px] lg:size-[310px] lg:opacity-60 xl:-left-[100px] xl:size-[350px] 2xl:-left-[75px]">
          <div className="faq-crystal-float relative size-full">
            <Image
              src="/assets-v/crystal.png"
              alt=""
              fill
              sizes="(max-width: 640px) 130px, (max-width: 1024px) 220px, 350px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Small Left Crystal */}
        <div className="absolute top-[54%] left-[8%] hidden size-[65px] opacity-65 xl:block 2xl:left-[10%] 2xl:size-[85px]">
          <div className="faq-crystal-reverse relative size-full">
            <Image
              src="/assets-v/crystal.png"
              alt=""
              fill
              sizes="85px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Large Right Crystal */}
        <div className="absolute -right-[65px] bottom-[8%] size-[120px] opacity-25 sm:-right-[90px] sm:size-[200px] sm:opacity-40 lg:-right-[100px] lg:size-[280px] lg:opacity-60 xl:-right-[65px] xl:size-[310px] 2xl:-right-[40px]">
          <div className="faq-crystal-reverse relative size-full">
            <Image
              src="/assets-v/crystal.png"
              alt=""
              fill
              sizes="(max-width: 640px) 120px, (max-width: 1024px) 200px, 310px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Small Right Crystal */}
        <div className="absolute top-[28%] right-[7%] hidden size-[75px] opacity-60 xl:block 2xl:right-[10%] 2xl:size-[95px]">
          <div className="faq-crystal-float relative size-full">
            <Image
              src="/assets-v/crystal.png"
              alt=""
              fill
              sizes="95px"
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* ==========================================
        MAIN CONTENT
    ========================================== */}

      <div className="relative z-10 mx-auto max-w-[940px]">
        {/* Section Header */}
        <header
          data-aos="fade-up"
          className="mx-auto mb-8 max-w-4xl text-center lg:mb-12"
        >
          <h2 id="faq-heading" className="section-heading">
            Common Questions
          </h2>

          <p className="mx-auto mt-3 max-w-xl font-sans text-md leading-relaxed text-muted sm:text-base md:text-xl">
            Quick answers to your most common questions.
          </p>
        </header>

        {/* ==========================================
          FAQ ACCORDION
      ========================================== */}

        <div className="space-y-3 sm:space-y-3.5">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              data-aos="fade-up"
              data-aos-delay={index * 50}
            >
              <FAQItem
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* ==========================================
        CRYSTAL FLOATING ANIMATIONS
    ========================================== */}

      <style jsx>{`
        @media (prefers-reduced-motion: no-preference) {
          .faq-crystal-float {
            animation: faq-crystal-float 9s ease-in-out infinite;
          }

          .faq-crystal-reverse {
            animation: faq-crystal-reverse 11s ease-in-out infinite;
          }

          @keyframes faq-crystal-float {
            0%,
            100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(6px, -18px, 0) rotate(5deg);
            }
          }

          @keyframes faq-crystal-reverse {
            0%,
            100% {
              transform: translate3d(0, 0, 0) rotate(0deg);
            }

            50% {
              transform: translate3d(-8px, 16px, 0) rotate(-5deg);
            }
          }
        }
      `}</style>
    </section>
  );
}
