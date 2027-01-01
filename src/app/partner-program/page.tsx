"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  BarChart3,
  Check,
  FileCheck2,
  Gift,
  Handshake,
  Link2,
  ShieldCheck,
  Calculator,
} from "lucide-react";

const tiers = [
  {
    name: "Associate",
    rate: 10,
    minimum: 0,
    range: "Under $2,500 / month",
    perks: [
      "Personal referral link",
      "Approved brand assets",
      "Available COA access",
    ],
  },
  {
    name: "Partner",
    rate: 12.5,
    minimum: 2500,
    range: "$2,500–$9,999 / month",
    perks: [
      "All Associate benefits",
      "Audience discount code*",
      "Priority partner support",
    ],
  },
  {
    name: "Senior",
    rate: 15,
    minimum: 10000,
    range: "$10,000–$49,999 / month",
    perks: [
      "All Partner benefits",
      "Dedicated account contact",
      "Early product updates",
    ],
  },
  {
    name: "Laboratory",
    rate: 18,
    minimum: 50000,
    range: "$50,000+ / month",
    perks: [
      "All Senior benefits",
      "Co-branded materials*",
      "Custom volume discussions",
    ],
  },
];

const benefits = [
  {
    icon: BarChart3,
    title: "Performance Insights",
    description: "Monitor qualifying referrals and estimated earnings.",
  },
  {
    icon: Link2,
    title: "Personal Referral Link",
    description: "Connect your research community through a dedicated link.",
  },
  {
    icon: FileCheck2,
    title: "Research Documentation",
    description: "Access available analytical reports and product information.",
  },
  {
    icon: Gift,
    title: "Brand Resources",
    description: "Approved imagery and materials for your partnership.",
  },
  {
    icon: Handshake,
    title: "Dedicated Assistance",
    description: "Support with program requirements and partner inquiries.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Partnerships",
    description: "Collaborate within laboratory research-use guidelines.",
  },
];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const earnings = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const maxSales = tiers[tiers.length - 1].minimum;
const silver =
  "linear-gradient(180deg,#fff 0%,#fafafa 15%,#f4f4f4 50%,#fafafa 85%,#fff 100%)";

function estimate(sales: number) {
  const tier =
    [...tiers].reverse().find((item) => sales >= item.minimum) ?? tiers[0];
  const next = tiers[tiers.indexOf(tier) + 1];
  return { tier, next, commission: (sales * tier.rate) / 100 };
}

function EarningsMeter({
  sales,
  onChange,
}: {
  sales: number;
  onChange: (sales: number) => void;
}) {
  const { tier, next, commission } = estimate(sales);
  const fraction = sales / maxSales;
  const angle = Math.PI * fraction;

  return (
    <section
      id="earnings"
      aria-labelledby="earnings-heading"
      className="ev-meter-card relative isolate mx-auto w-full max-w-[520px] scroll-mt-28 overflow-hidden rounded-[28px] border border-white/10 p-5 text-white sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="earnings-heading"
          className="flex items-center text-white gap-2 font-heading text-sm font-medium"
        >
          <Calculator size={17} strokeWidth={1.6} aria-hidden="true" />
          Earnings calculator
        </h2>
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium">
          {tier.name} · {tier.rate}%
        </span>
      </div>

      <div className="ev-dial relative mx-auto mt-6 max-w-[380px]">
        <svg
          viewBox="0 0 360 186"
          className="block w-full"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 178 A164 164 0 0 1 344 178"
            stroke="#ffffff25"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M16 178 A164 164 0 0 1 344 178"
            stroke="#f6f6f6"
            strokeWidth="7"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1 1"
            strokeDashoffset={1 - fraction}
          />
          {Array.from({ length: 61 }, (_, i) => (
            <path
              key={i}
              d={i % 6 ? "M34 178h5" : "M34 178h11"}
              transform={`rotate(${i * 3} 180 178)`}
              stroke={i <= fraction * 60 ? "#f5f5f5" : "#ffffff45"}
              strokeWidth={i % 6 ? 1 : 1.6}
            />
          ))}
          <circle
            cx={180 - 164 * Math.cos(angle)}
            cy={178 - 164 * Math.sin(angle)}
            r="8"
            fill="#181818"
            stroke="white"
            strokeWidth="4"
          />
        </svg>
        <div className="absolute inset-x-0 bottom-[4%] text-center">
          <p className="text-[clamp(10px,3.8cqw,13px)] text-white/70">
            Estimated monthly earnings
          </p>
          <output
            htmlFor="referral-sales"
            aria-live="off"
            className="mt-1 block font-heading text-[clamp(22px,10.8cqw,42px)] leading-tight font-medium tracking-[-0.045em] tabular-nums"
          >
            {earnings.format(commission)}
          </output>
        </div>
      </div>
      <div
        className="mt-1 flex justify-between text-[11px] text-white/65"
        aria-hidden="true"
      >
        <span>$0</span>
        <span>$50k</span>
      </div>

      <div className="mt-5 border-t border-white/15 pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <label htmlFor="referral-sales" className="text-sm text-white/85">
            Monthly referral sales
          </label>
          <strong className="font-heading text-xl font-medium tabular-nums">
            {usd.format(sales)}
          </strong>
        </div>
        <input
          id="referral-sales"
          type="range"
          min={0}
          max={maxSales}
          step={100}
          value={sales}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={`${usd.format(sales)} in sales, ${tier.rate}% commission, estimated earnings ${earnings.format(commission)}`}
          className="ev-slider"
          style={{
            backgroundImage: `linear-gradient(to right,#fff ${fraction * 100}%,#ffffff36 ${fraction * 100}%)`,
          }}
        />
        <div
          role="group"
          aria-label="Try a monthly sales amount"
          className="grid grid-cols-4 gap-1.5"
        >
          {[2500, 5000, 10000, 50000].map((amount) => (
            <button
              key={amount}
              type="button"
              onClick={() => onChange(amount)}
              aria-pressed={sales === amount}
              className="min-h-10 cursor-pointer rounded-xl border border-white/15 text-xs font-medium transition-colors hover:border-white/50 aria-pressed:bg-white aria-pressed:text-black sm:text-sm"
            >
              ${amount / 1000}k
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-[13px] leading-relaxed text-white/75">
          {next ? (
            <>
              <strong className="font-semibold text-white">
                {usd.format(next.minimum - sales)}
              </strong>{" "}
              more in sales unlocks the {next.rate}% rate.
            </>
          ) : (
            "You’ve reached the highest illustrative rate."
          )}
        </p>
      </div>
    </section>
  );
}

export default function PartnerProgramPage() {
  const [sales, setSales] = useState(5000);
  const meter = useRef<HTMLDivElement>(null);
  const { tier: activeTier } = estimate(sales);

  function previewTier(minimum: number) {
    setSales(minimum);
    const panel = meter.current;
    if (!panel) return;
    panel.querySelector("input")?.focus({ preventScroll: true });
    panel.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <main className="ev-partners min-h-screen bg-white font-sans text-primary">
      <header
        className="relative isolate overflow-hidden px-4 pt-28 pb-12 sm:px-6 sm:pt-32 lg:px-8 lg:pt-36 lg:pb-20"
        style={{ background: silver }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 1100 240"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 w-full text-black/[0.055]"
        >
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${100 + i * 7} C270 ${340 - i * 6} 540 ${-110 + i * 10} 1120 ${110 + i * 8}`}
              fill="none"
              stroke="currentColor"
            />
          ))}
        </svg>
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <div className="text-center lg:text-left">
            <h1 className="font-heading text-[clamp(1.85rem,7vw,3.9rem)] leading-[1.09] font-medium tracking-[-0.045em] lg:text-[clamp(2.5rem,4.1vw,3.9rem)]">
              Share your link.{" "}
              <span className="bg-linear-to-r from-primary to-[#686868] bg-clip-text text-transparent">
                Earn up to {tiers[tiers.length - 1].rate}%.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-[460px] text-base leading-relaxed text-muted lg:mx-0 lg:text-lg">
              Refer your research community to EVEXIA. Your commission rate
              rises with qualifying monthly sales.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link href="/contact" className="btn-primary">
                Become a Partner{" "}
                <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <a href="#commission-tiers" className="btn-secondary">
                View Tiers{" "}
                <ArrowDown size={17} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              Illustrative estimates only. Approval and program terms apply.
            </p>
          </div>
          <div ref={meter} className="min-w-0">
            <EarningsMeter sales={sales} onChange={setSales} />
          </div>
        </div>
      </header>

      <section
        id="commission-tiers"
        aria-labelledby="commission-heading"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 sm:px-6 lg:px-8"
      >
        <header className="mx-auto mb-8 max-w-4xl text-center lg:mb-12">
          <h2 id="commission-heading" className="section-heading">
            Commission Tiers
          </h2>
          <p className="mt-3 font-sans text-md text-muted sm:text-base md:text-xl">
            Compare monthly sales thresholds and preview your earnings.
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier, i) => {
            const active = tier === activeTier;
            return (
              <article
                key={tier.name}
                data-active={active}
                className="ev-tier flex min-w-0 flex-col rounded-[24px] border p-5 xl:p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-inherit!">
                    {tier.name}
                  </h3>

                  <div className="flex h-5 items-end gap-1" aria-hidden="true">
                    {tiers.map((level, j) => (
                      <span
                        key={level.name}
                        className="w-1 rounded-full bg-current"
                        style={{
                          height: 8 + j * 4,
                          opacity: j <= i ? 1 : 0.18,
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-7 font-heading text-[48px] leading-none font-medium tracking-[-0.055em]">
                  {tier.rate}
                  <span className="ml-1 text-2xl">%</span>
                </p>
                <p className="mt-3 text-[13px] font-medium">{tier.range}</p>
                <ul className="mt-5 flex-1 space-y-3 border-t border-current/15 pt-5">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <Check
                        aria-hidden="true"
                        strokeWidth={1.8}
                        size={16}
                        className="mt-0.5 shrink-0"
                      />
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => previewTier(tier.minimum)}
                  aria-controls="earnings"
                  aria-label={`Try ${tier.name} at ${usd.format(tier.minimum)} monthly sales`}
                  className="mt-7 flex min-h-11 w-full cursor-pointer items-center justify-between rounded-full border border-current/20 px-4 font-heading text-xs font-semibold transition-colors hover:border-current"
                >
                  Try {usd.format(tier.minimum)}{" "}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <Link
                  href="/contact"
                  className="mt-3 py-2 text-center text-sm font-medium underline-offset-4 hover:underline"
                >
                  Become a Partner
                </Link>
                <span className="mt-1 min-h-4 text-center text-[11px] uppercase tracking-wider text-white/75">
                  {active ? "Current estimate" : ""}
                </span>
              </article>
            );
          })}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted sm:text-sm">
          * Rates and benefits are illustrative. Your approved partner agreement
          determines eligibility, commissions, discount codes and available
          materials.
        </p>
      </section>

      <section
        aria-labelledby="benefits-heading"
        className="px-4 py-12 sm:px-6 lg:px-8 lg:py-20"
        style={{ background: silver }}
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto mb-8 text-center lg:mb-12">
            <h2 id="benefits-heading" className="section-heading">
              Partner Benefits
            </h2>
          </header>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {benefits.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="group flex gap-4 rounded-[22px] border border-black/[0.07] bg-white p-5 transition-shadow hover:shadow-[0_12px_32px_#00000009] sm:p-6"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-linear-to-br from-white via-[#f6f6f6] to-[#ddd] shadow-sm transition-transform motion-safe:group-hover:-translate-y-1">
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold tracking-tight">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-9 flex justify-center lg:mt-12">
            <Link href="/contact" className="btn-primary">
              <Handshake size={18} strokeWidth={1.6} aria-hidden="true" />
              Become a Partner{" "}
              <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .ev-partners .ev-meter-card, .ev-partners .ev-tier[data-active="true"] {
          color:white;
          background:radial-gradient(ellipse at 15% 0%,#404143,transparent 65%),linear-gradient(135deg,#242527,#111214);
          box-shadow:inset 0 1px 0 #ffffff20,0 18px 42px -16px #0004;
        }
        .ev-dial {container-type:inline-size}
        .ev-slider {
          display:block;width:100%;height:44px;appearance:none;cursor:pointer;
          background-color:transparent;background-size:100% 5px;background-position:center;
          background-repeat:no-repeat;margin:0 0 4px;
        }
        .ev-slider::-webkit-slider-thumb {
          appearance:none; width:22px;height:22px;border-radius:50%;
          background:#202124;border:5px solid white;box-shadow:0 0 0 4px #ffffff22;
        }
        .ev-slider::-moz-range-thumb {
          width:12px;height:12px;border-radius:50%;
          background:#202124;border:5px solid white;box-shadow:0 0 0 4px #ffffff22;
        }
        .ev-tier {background:linear-gradient(165deg,#f5f5f5,white 54%);border-color:#00000016}
        .ev-tier[data-active="true"] {border-color:#242424}
        .ev-partners :is(a,button,input):focus-visible {outline:2px solid currentColor;outline-offset:3px}
        .ev-slider:focus-visible {outline-color:white!important}
      `}</style>
    </main>
  );
}
