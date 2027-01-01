"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Mail, X, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [notice, setNotice] = useState("");

  const timerRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Show newsletter 4 seconds after entering the website
  useEffect(() => {
    timerRef.current = window.setTimeout(() => {
      setIsOpen(true);
      timerRef.current = null;
    }, 4000);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  // Close popup
  const closePopup = () => {
    setIsOpen(false);
  };

  // Manually open popup
  const openPopup = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    setNotice("");
    setIsOpen(true);
  };

  // Scroll lock and escape key
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  // Newsletter subscription
  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !agreed) return;

    const recipient = process.env.NEXT_PUBLIC_NEWSLETTER_EMAIL;

    if (!recipient) {
      setNotice("Newsletter registration is currently unavailable.");
      return;
    }

    const subject = "EVEXIA - Newsletter Subscription";

    const body = `Email: ${email.trim()}\n\nI agree to receive research updates, new product announcements, and exclusive offers from EVEXIA.`;
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setNotice("Send the prepared email to request your subscription.");
  };

  return (
    <>
      {isOpen && (
        <div
          className="newsletter-overlay fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/45 p-3 backdrop-blur-[8px] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePopup();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") closePopup();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-heading"
            aria-describedby="newsletter-description"
            className="newsletter-popup relative my-auto grid w-full max-w-[440px] overflow-hidden rounded-[26px] border border-white/70 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.25)] md:max-w-[860px] md:grid-cols-[44%_56%] md:rounded-[32px]"
          >
            {/* ==========================================
              CLOSE BUTTON
          ========================================== */}

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closePopup}
              aria-label="Close newsletter"
              className="group absolute top-3 right-3 z-40 grid size-10 cursor-pointer place-items-center rounded-full border border-black/[0.08] bg-white/85 text-primary shadow-[0_2px_10px_rgba(0,0,0,0.04)] backdrop-blur-md transition-colors duration-300 hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:top-4 sm:right-4"
            >
              <X
                size={19}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform duration-500 motion-safe:group-hover:rotate-90"
              />
            </button>

            {/* ==========================================
              LEFT — PRODUCT SHOWCASE
          ========================================== */}

            <div className="relative isolate h-[195px] overflow-hidden bg-[#eeeeee] sm:h-[235px] md:h-full md:min-h-[520px]">
              {/* Pearl Silver Background */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-20"
                style={{
                  background: `
                  radial-gradient(
                    ellipse at 65% 35%,
                    #ffffff 0%,
                    transparent 65%
                  ),
                  linear-gradient(
                    145deg,
                    #e5e5e5 0%,
                    #f7f7f7 45%,
                    #e8e8e8 100%
                  )
                `,
                }}
              />

              {/* Oversized Brand Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none md:-rotate-90"
              >
                <span className="block font-heading text-[78px] leading-none font-medium tracking-[-0.045em] whitespace-nowrap text-black/[0.045] uppercase sm:text-[100px] md:text-[128px]">
                  EVEXIA
                </span>
              </div>

              {/* Brand Logo */}
              <div className="absolute top-5 left-5 z-20 w-[76px] sm:top-6 sm:left-6 sm:w-[90px] md:top-8 md:left-8">
                <Image
                  src="/assets-v/evexia.png"
                  alt="EVEXIA"
                  width={200}
                  height={150}
                  className="h-auto w-full object-contain mix-blend-multiply select-none"
                />
              </div>

              {/* Crystal Ball — Top Right */}
              <div
                aria-hidden="true"
                className="newsletter-crystal pointer-events-none absolute -top-12 -right-10 -z-10 size-[135px] opacity-50 sm:size-[170px] md:-top-16 md:-right-20 md:size-[245px]"
              >
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="245px"
                  className="object-contain mix-blend-multiply"
                />
              </div>

              {/* Crystal Ball — Bottom Left */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-8 -left-8 -z-10 size-[110px] opacity-60 sm:size-[140px] md:-bottom-16 md:-left-16 md:size-[210px]"
              >
                <Image
                  src="/assets-v/crystal.png"
                  alt=""
                  fill
                  sizes="210px"
                  className="object-contain mix-blend-multiply"
                />
              </div>

              {/* Floating Product */}
              <div className="pointer-events-none absolute top-[52%] left-1/2 aspect-square w-[300px] -translate-x-1/2 -translate-y-1/2 select-none sm:w-[355px] md:top-1/2 md:w-[145%]">
                <div className="newsletter-product relative size-full">
                  <Image
                    src="/assets-v/vial.png"
                    alt="EVEXIA research peptide vial"
                    fill
                    sizes="(max-width: 767px) 355px, 560px"
                    className="object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.08)]"
                  />
                </div>
              </div>

              {/* Bottom Editorial Detail */}
              <div className="absolute right-7 bottom-7 left-7 hidden items-center justify-between md:flex">
                <span className="font-heading text-[10px] font-medium tracking-[0.18em] text-primary/65 uppercase">
                  Research Collection
                </span>

                <div aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-px w-10 bg-black/25" />
                  <span className="size-1.5 rounded-full bg-primary" />
                </div>
              </div>

              {/* Mobile Image Blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-white to-transparent md:hidden"
              />
            </div>

            {/* ==========================================
              RIGHT — NEWSLETTER CONTENT
          ========================================== */}

            <div className="relative flex min-w-0 flex-col justify-center bg-white px-5 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-8 md:px-10 md:py-14 lg:px-12">
              {/* Newsletter Eyebrow */}
              <div className="newsletter-content mb-5 flex items-center justify-center gap-2.5 md:mb-6 md:justify-start">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-black/[0.07] bg-linear-to-br from-white via-[#f6f6f6] to-[#e5e5e5] shadow-[0_2px_6px_rgba(0,0,0,0.05)]">
                  <Mail
                    size={16}
                    strokeWidth={1.55}
                    aria-hidden="true"
                    className="text-primary"
                  />
                </span>

                <span className="font-heading text-[10px] font-semibold tracking-[0.18em] text-muted uppercase sm:text-[11px]">
                  The EVEXIA Newsletter
                </span>
              </div>

              {/* Heading */}
              <h2
                id="newsletter-heading"
                className="newsletter-content text-center font-heading text-[clamp(1.85rem,8vw,2.5rem)] leading-[1.08] font-medium tracking-[-0.045em] text-primary md:text-left md:text-[38px] lg:text-[43px]"
                style={{ animationDelay: "80ms" }}
              >
                Be the first
                <span className="block bg-linear-to-r from-[#181818] via-[#555555] to-[#999999] bg-clip-text text-transparent">
                  to know.
                </span>
              </h2>

              {/* Description */}
              <p
                id="newsletter-description"
                className="newsletter-content mx-auto mt-3 max-w-[340px] text-center font-sans text-[13px] leading-[1.7] text-muted sm:text-[15px] md:mx-0 md:mt-4 md:text-left"
                style={{ animationDelay: "140ms" }}
              >
                Get early access to new arrivals, research updates and exclusive
                offers from EVEXIA.
              </p>

              {/* ==========================================
                SUBSCRIPTION FORM
            ========================================== */}

              <form
                onSubmit={handleSubscribe}
                className="newsletter-content mt-5 text-left md:mt-7"
                style={{ animationDelay: "200ms" }}
              >
                {/* Email Input */}
                <div>
                  <label
                    htmlFor="newsletter-email"
                    className="mb-2 block font-heading text-xs font-semibold tracking-[-0.01em] text-primary sm:text-[13px]"
                  >
                    Email address
                  </label>

                  <div className="group relative">
                    <Mail
                      size={18}
                      strokeWidth={1.55}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-black/40 transition-colors duration-300 group-focus-within:text-primary"
                    />

                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="you@example.com"
                      className="h-[50px] w-full rounded-[14px] border border-black/10 bg-[#f7f7f7] pr-4 pl-12 font-sans text-base text-primary outline-none transition-all duration-300 placeholder:text-sm placeholder:text-[#888888] focus:border-primary/50 focus:bg-white focus:shadow-[0_0_0_4px_rgba(0,0,0,0.035)] sm:h-[54px]"
                    />
                  </div>
                </div>

                {/* Consent */}
                <div className="mt-4 flex items-start gap-2.5">
                  <input
                    id="newsletter-consent"
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(event) => setAgreed(event.target.checked)}
                    className="mt-0.5 size-4 shrink-0 cursor-pointer rounded-md accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  />

                  <label
                    htmlFor="newsletter-consent"
                    className="cursor-pointer font-sans text-[11px] leading-[1.65] text-muted sm:text-xs"
                  >
                    I agree to receive email updates and offers. Unsubscribe
                    anytime. See our{" "}
                    <Link
                      href="/privacy-policy"
                      onClick={closePopup}
                      className="font-medium text-primary underline decoration-black/30 underline-offset-2 transition-colors hover:decoration-black"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                {/* Subscribe Button */}
                <button
                  type="submit"
                  disabled={!agreed || !email.trim()}
                  className="group/subscribe relative isolate mt-5 flex h-[52px] w-full cursor-pointer items-center justify-between overflow-hidden rounded-full bg-[#181818] py-1.5 pr-1.5 pl-6 text-white shadow-[0_5px_15px_rgba(0,0,0,0.12)] transition-all duration-500 enabled:hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 sm:h-[56px] md:mt-6"
                >
                  {/* Graphite Surface */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-r from-[#303030] via-[#1a1a1a] to-[#101010]"
                  />

                  {/* Liquid Hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full left-1/2 -z-10 aspect-square w-[130%] -translate-x-1/2 scale-0 rounded-full bg-[#414141] transition-[scale,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-enabled/subscribe:group-hover/subscribe:-translate-y-1/2 group-enabled/subscribe:group-hover/subscribe:scale-100 motion-reduce:transition-none"
                  />

                  {/* Balance */}
                  <span aria-hidden="true" className="w-5" />

                  <span className="font-heading text-[13px] font-semibold tracking-[0.055em] uppercase sm:text-sm">
                    Subscribe Now
                  </span>

                  {/* Silver Arrow */}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-white via-[#eeeeee] to-[#c4c4c4] text-primary shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] transition-transform duration-500 sm:size-11">
                    <ArrowRight
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="-rotate-45 transition-transform duration-500 ease-out motion-safe:group-hover/subscribe:rotate-0"
                    />
                  </span>
                </button>

                {/* Status Message */}
                {notice && (
                  <p
                    role="status"
                    className="mt-4 rounded-xl border border-black/[0.07] bg-[#f7f7f7] px-4 py-3 text-center font-sans text-xs leading-relaxed text-primary"
                  >
                    {notice}
                  </p>
                )}

                {/* Privacy Note */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  <ShieldCheck
                    size={15}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-primary/60"
                  />

                  <span className="font-sans text-[11px] text-muted">
                    Unsubscribe at any time.
                  </span>
                </div>
              </form>

              {/* Dismiss Action */}
              <button
                type="button"
                onClick={closePopup}
                className="mx-auto mt-4 w-fit cursor-pointer border-b border-black/20 pb-0.5 font-heading text-xs font-medium text-muted transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                No thanks, continue browsing
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ==========================================
        PREMIUM ANIMATIONS
    ========================================== */}

      <style jsx>{`
        .newsletter-overlay {
          animation: newsletterOverlay 350ms ease-out both;
        }

        .newsletter-popup {
          animation: newsletterEntrance 650ms cubic-bezier(0.22, 1, 0.36, 1)
            both;
        }

        .newsletter-content {
          animation: newsletterContent 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .newsletter-product {
          animation: newsletterFloat 7s ease-in-out infinite;
        }

        .newsletter-crystal {
          animation: newsletterCrystal 12s ease-in-out infinite;
        }

        @keyframes newsletterOverlay {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }

        @keyframes newsletterEntrance {
          from {
            opacity: 0;
            transform: translate3d(0, 30px, 0) scale(0.965);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }

        @keyframes newsletterContent {
          from {
            opacity: 0;
            transform: translateY(14px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes newsletterFloat {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }

          50% {
            transform: translate3d(0, -9px, 0) rotate(1.5deg);
          }
        }

        @keyframes newsletterCrystal {
          0%,
          100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }

          50% {
            transform: translate3d(-8px, 10px, 0) rotate(12deg);
          }
        }

        @media (max-height: 600px) and (max-width: 767px) {
          .newsletter-popup > div:first-of-type {
            height: 140px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .newsletter-overlay,
          .newsletter-popup,
          .newsletter-content,
          .newsletter-product,
          .newsletter-crystal {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
