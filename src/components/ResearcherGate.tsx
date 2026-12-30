"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
  LockKeyhole,
  Check,
} from "lucide-react";
import Image from "next/image";

const STORAGE_KEY = "ascend-researcher-verified-v1";

type ResearcherGateProps = {
  children: ReactNode;
};

type GatePhase = "checking" | "prompt" | "accepted";

export default function ResearcherGate({ children }: ResearcherGateProps) {
  const [phase, setPhase] = useState<GatePhase>("checking");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [researchConfirmed, setResearchConfirmed] = useState(false);

  const firstCheckboxRef = useRef<HTMLInputElement>(null);

  const canContinue = ageConfirmed && researchConfirmed;

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "accepted") {
        setPhase("accepted");
        return;
      }
    } catch {}

    setPhase("prompt");
  }, []);

  useEffect(() => {
    if (phase !== "prompt") return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    firstCheckboxRef.current?.focus();

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [phase]);

  const acceptedNowRef = useRef(false);

  const handleContinue = () => {
    if (!canContinue) return;

    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}

    acceptedNowRef.current = true;

    setPhase("accepted");
  };

  useEffect(() => {
    if (phase !== "accepted" || !acceptedNowRef.current) return;

    acceptedNowRef.current = false;

    window.dispatchEvent(new Event("researcher-gate:accepted"));
  }, [phase]);

  if (phase === "checking") {
    return (
      <div aria-hidden="true" className="fixed inset-0 z-[99999] bg-white" />
    );
  }

  if (phase === "accepted") {
    return <>{children}</>;
  }

return (
  <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="verification-title"
    aria-describedby="verification-description"
    className="fixed inset-0 z-[99999] overflow-y-auto bg-white lg:overflow-hidden"
  >
    {/* ==========================================
        MOBILE BACKGROUND
    ========================================== */}

    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden lg:hidden"
    >
      <Image
        src="/assets-v/home-img.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Soft Silver Overlay */}
      <div className="absolute inset-0 bg-white/30" />
    </div>

    <div className="relative z-10 grid min-h-dvh grid-cols-1 lg:h-dvh lg:grid-cols-2">
      {/* ==========================================
          LEFT — BRAND SHOWCASE
      ========================================== */}

      <section
        aria-label="EVEXIA Research"
        className="relative hidden min-h-0 overflow-hidden bg-[#f4f4f4] lg:block lg:h-full"
      >
        {/* Product Image */}

        <Image
          src="/assets-v/home-img.png"
          alt="EVEXIA Research Peptides"
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />

        {/* Bottom Silver Gradient */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-linear-to-t from-[#f5f5f5] via-[#f5f5f5]/90 to-transparent"
        />

        {/* Brand Content */}

        <div className="absolute inset-x-0 bottom-0 z-10 px-8 pb-9 xl:px-12 xl:pb-12">
         
          {/* Heading */}

          <h2 className="max-w-xl font-heading text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.1] font-medium tracking-[0.015em] text-primary uppercase">
            Precision in
            <span className="block">Research.</span>
          </h2>

          {/* Description */}

          <p className="mt-4 max-w-[420px] font-sans text-sm leading-[1.7] text-muted xl:text-base">
            Research peptides with accessible laboratory documentation and
            batch-specific testing reports.
          </p>
        </div>

        {/* Vertical Silver Edge */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-px bg-linear-to-b from-transparent via-black/10 to-transparent"
        />
      </section>

      {/* ==========================================
          RIGHT — RESEARCHER VERIFICATION
      ========================================== */}

      <section className="relative isolate flex min-h-dvh flex-col px-4 py-6 sm:px-10 sm:py-12 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:bg-white xl:px-16">
        {/* Desktop Silver Background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 hidden lg:block"
          style={{
            background: `
              linear-gradient(
                180deg,
                #ffffff 0%,
                #fafafa 20%,
                #f6f6f6 50%,
                #fafafa 80%,
                #ffffff 100%
              )
            `,
          }}
        />

        {/* ==========================================
            MAIN VERIFICATION CONTAINER
        ========================================== */}

        <div className="relative z-10 mx-auto my-auto w-full max-w-[500px] max-lg:overflow-hidden max-lg:rounded-[30px] max-lg:border max-lg:border-white/80 max-lg:bg-white/75 max-lg:px-5 max-lg:py-7 max-lg:shadow-[0_15px_50px_rgba(0,0,0,0.09),inset_1px_1px_2px_rgba(255,255,255,0.95)] max-lg:backdrop-blur-[18px] sm:max-lg:p-9">
          {/* Mobile Glass Reflection */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-linear-to-br from-white/35 via-transparent to-white/20 lg:hidden"
          />

        

          {/* ==========================================
              VERIFICATION HEADING
          ========================================== */}

          <header>
            <h1
              id="verification-title"
              className="font-heading text-[clamp(25px,7.5vw,34px)] leading-[1.1] font-medium tracking-[0.015em] text-primary uppercase sm:text-[38px] xl:text-[42px]"
            >
              Researcher
              <span className="block">Verification</span>
            </h1>

            <p
              id="verification-description"
              className="mt-3 max-w-md font-sans text-[13px] leading-[1.7] text-muted sm:text-[15px] lg:mt-4 lg:text-base"
            >
              Welcome to{" "}
              <strong className="font-semibold text-primary">EVEXIA.</strong>{" "}
              Our products are exclusively for qualified researchers. Please
              confirm your eligibility to continue.
            </p>
          </header>

          {/* ==========================================
              VERIFICATION CHECKBOXES
          ========================================== */}

          <fieldset className="mt-6 space-y-3 lg:mt-7">
            <legend className="sr-only">
              Researcher eligibility requirements
            </legend>

            {/* ==========================================
                AGE CONFIRMATION
            ========================================== */}

            <label
              className={`group relative flex cursor-pointer items-start gap-3 rounded-[18px] border p-4 transition-all duration-300 sm:gap-4 sm:p-5 ${
                ageConfirmed
                  ? "border-primary/70 bg-linear-to-br from-white to-[#eeeeee] shadow-[0_4px_14px_rgba(0,0,0,0.045)]"
                  : "border-black/10 bg-white/75 hover:border-primary/35 hover:bg-white"
              }`}
            >
              <input
                ref={firstCheckboxRef}
                type="checkbox"
                checked={ageConfirmed}
                onChange={(event) => setAgeConfirmed(event.target.checked)}
                className="peer sr-only"
              />

              {/* Custom Checkbox */}

              <span
                aria-hidden="true"
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-primary sm:size-[22px] ${
                  ageConfirmed
                    ? "border-primary bg-linear-to-br from-[#404040] via-primary to-primary-dark text-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]"
                    : "border-black/25 bg-white text-transparent group-hover:border-primary/60"
                }`}
              >
                <Check
                  size={14}
                  strokeWidth={2.5}
                  className={`transition-all duration-300 ${
                    ageConfirmed
                      ? "scale-100 opacity-100"
                      : "scale-50 opacity-0"
                  }`}
                />
              </span>

              {/* Checkbox Content */}

              <span className="font-sans text-[13px] leading-[1.7] text-primary sm:text-[15px]">
                I confirm that I am{" "}
                <strong className="font-semibold">
                  21 years of age or older.
                </strong>
              </span>
            </label>

            {/* ==========================================
                RESEARCH CONFIRMATION
            ========================================== */}

            <label
              className={`group relative flex cursor-pointer items-start gap-3 rounded-[18px] border p-4 transition-all duration-300 sm:gap-4 sm:p-5 ${
                researchConfirmed
                  ? "border-primary/70 bg-linear-to-br from-white to-[#eeeeee] shadow-[0_4px_14px_rgba(0,0,0,0.045)]"
                  : "border-black/10 bg-white/75 hover:border-primary/35 hover:bg-white"
              }`}
            >
              <input
                type="checkbox"
                checked={researchConfirmed}
                onChange={(event) => setResearchConfirmed(event.target.checked)}
                className="peer sr-only"
              />

              {/* Custom Checkbox */}

              <span
                aria-hidden="true"
                className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[6px] border transition-all duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-primary sm:size-[22px] ${
                  researchConfirmed
                    ? "border-primary bg-linear-to-br from-[#404040] via-primary to-primary-dark text-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]"
                    : "border-black/25 bg-white text-transparent group-hover:border-primary/60"
                }`}
              >
                <Check
                  size={14}
                  strokeWidth={2.5}
                  className={`transition-all duration-300 ${
                    researchConfirmed
                      ? "scale-100 opacity-100"
                      : "scale-50 opacity-0"
                  }`}
                />
              </span>

              {/* Checkbox Content */}

              <span className="font-sans text-[13px] leading-[1.7] text-primary sm:text-[15px]">
                I am a{" "}
                <strong className="font-semibold">qualified researcher</strong>{" "}
                purchasing exclusively for{" "}
                <strong className="font-semibold">
                  laboratory or in vitro research,
                </strong>{" "}
                not for human or veterinary use.
              </span>
            </label>
          </fieldset>

          {/* ==========================================
              CONTINUE BUTTON
          ========================================== */}

          <button
            type="button"
            onClick={handleContinue}
            disabled={!canContinue}
            className="btn-primary mt-5 h-12! w-full disabled:cursor-not-allowed disabled:opacity-50 sm:h-[54px]! lg:mt-6"
          >
            Enter EVEXIA
          </button>

          {/* ==========================================
              RESEARCH DISCLAIMER
          ========================================== */}

          <div className="mt-5 flex items-start gap-3 rounded-[18px] border border-black/[0.055] bg-black/[0.025] p-4 sm:gap-3.5 sm:p-5">
            {/* Shield Icon */}

            <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-black/[0.055] bg-linear-to-br from-white via-[#fafafa] to-[#e5e5e5] shadow-[0_2px_6px_rgba(0,0,0,0.04)] sm:size-10">
              <ShieldCheck
                strokeWidth={1.5}
                className="size-[19px] text-primary sm:size-[21px]"
                aria-hidden="true"
              />
            </span>

            {/* Disclaimer Content */}

            <div className="min-w-0">
              <h2 className="font-heading text-[11px] font-semibold tracking-[0.075em] text-primary uppercase sm:text-xs">
                Research Use Only
              </h2>

              <p className="mt-1.5 font-sans text-xs leading-[1.7] text-muted sm:text-[13px]">
                EVEXIA products are not intended for human consumption,
                veterinary use, diagnostic, therapeutic, or medical
                applications.
              </p>
            </div>
          </div>

          {/* ==========================================
              BOTTOM LINKS
          ========================================== */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4 lg:mt-6 lg:pt-5">
            {/* Exit Website */}

            <a
              href="https://www.google.com/"
              className="font-sans text-[11px] font-medium text-muted underline-offset-4 transition-colors duration-300 hover:text-primary hover:underline sm:text-xs"
            >
              Not a researcher? Exit site
            </a>

            {/* Age Requirement */}

            <span className="flex items-center gap-2 font-heading text-[10px] font-medium tracking-[0.055em] text-muted uppercase sm:text-[11px]">
              <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-black/15 px-1 font-heading text-[9px] font-semibold text-primary">
                21+
              </span>
              Researchers Only
            </span>
          </div>
        </div>
      </section>
    </div>
  </div>
);
}
