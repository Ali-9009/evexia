"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Check,
  LockKeyhole,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  PackageSearch,
  Search,
  Truck,
  ArrowUpRight,
  ArrowRight,
  Plane,
  LoaderCircle,
  Headset,
  ScanLine,
  CircleAlert,
} from "lucide-react";

import type { ReactNode } from "react";
import { Wifi, Signal, BatteryFull } from "lucide-react";

interface DemoOrder {
  id: string;
  email: string;
  status: keyof typeof statusLabels;
  carrier: string;
  eta: string;
  items: { name: string; qty: number }[];
}

const DEMO_ORDERS: DemoOrder[] = [
  {
    id: "ORD-1042",
    email: "demo@yourshop.com",
    status: "out_for_delivery",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "BPC-157", qty: 1 }],
  },
  {
    id: "ORD-1033",
    email: "sara@example.com",
    status: "shipped",
    carrier: "Demo carrier",
    eta: "Not available",
    items: [{ name: "TB-500", qty: 1 }],
  },
  {
    id: "ORD-1001",
    email: "ali@example.com",
    status: "delivered",
    carrier: "Demo carrier",
    eta: "Delivered (demo)",
    items: [{ name: "GHK-Cu", qty: 1 }],
  },
];

const STEPS = [
  {
    key: "placed",
    label: "Order Placed",
    description: "Your order has been received.",
    icon: Package,
  },
  {
    key: "packed",
    label: "Packed",
    description: "Your order is prepared for shipping.",
    icon: PackageCheck,
  },
  {
    key: "shipped",
    label: "Shipped",
    description: "Your package is on its way.",
    icon: Truck,
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    description: "Your package is with the delivery carrier.",
    icon: MapPin,
  },
  {
    key: "delivered",
    label: "Delivered",
    description: "Your package has arrived.",
    icon: Check,
  },
];

const statusLabels = {
  placed: "Order Placed",
  packed: "Order Packed",
  shipped: "On Its Way",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

function DeliveryRoute({
  progress,
  delivered,
  idle,
}: {
  progress: number;
  delivered: boolean;
  idle: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-3 w-full max-w-[420px]"
    >
      <svg
        viewBox="0 0 400 155"
        fill="none"
        className="w-full overflow-visible"
      >
        {/* Decorative Map Lines */}

        <g stroke="#ffffff" strokeWidth="0.65" strokeOpacity="0.07">
          {Array.from({ length: 8 }).map((_, index) => (
            <path
              key={index}
              d={`
                M -20 ${35 + index * 13}
                C 80 ${-10 + index * 13},
                  150 ${150 + index * 8},
                  240 ${65 + index * 9}
                S 350 ${20 + index * 8},
                  430 ${90 + index * 8}
              `}
            />
          ))}
        </g>

        {/* Inactive Route */}

        <path
          d="M30 115 C115 -15 285 -15 370 115"
          stroke="#ffffff"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeDasharray="5 7"
          strokeLinecap="round"
        />

        {/* Active Route */}

        <path
          d="M30 115 C115 -15 285 -15 370 115"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={idle ? 100 : 100 - progress}
          className="transition-[stroke-dashoffset] duration-[1200ms] ease-out motion-reduce:transition-none"
        />

        {/* Starting Point */}

        <circle cx="30" cy="115" r="18" fill="#ffffff" fillOpacity="0.06" />

        <circle cx="30" cy="115" r="11" stroke="#ffffff" strokeOpacity="0.4" />

        <circle cx="30" cy="115" r="5" fill="#ffffff" />

        {/* Destination */}

        <circle cx="370" cy="115" r="18" fill="#ffffff" fillOpacity="0.06" />

        <circle cx="370" cy="115" r="11" stroke="#ffffff" strokeOpacity="0.4" />

        <circle
          cx="370"
          cy="115"
          r="5"
          fill={delivered ? "#ffffff" : "#242424"}
          stroke="#ffffff"
          strokeWidth="1.5"
        />

        {/* Animated Plane */}

        {!delivered && (
          <g>
            <animateMotion
              dur="6s"
              repeatCount="indefinite"
              rotate="auto"
              path="M30 115 C115 -15 285 -15 370 115"
              calcMode="paced"
            />

            <circle r="20" fill="#ffffff" fillOpacity="0.08" />

            <circle
              r="14"
              fill="#242424"
              stroke="#ffffff"
              strokeOpacity="0.25"
            />

            <g transform="rotate(45)">
              <Plane
                x={-9}
                y={-9}
                width={18}
                height={18}
                color="#ffffff"
                strokeWidth={1.6}
              />
            </g>
          </g>
        )}
      </svg>

      {/* Route Labels */}

      <div className="-mt-3 flex items-center justify-between px-1">
        <span className="font-heading text-[9px] font-medium tracking-[0.15em] text-white/60 uppercase sm:text-[10px]">
          Dispatch
        </span>

        <span className="font-heading text-[9px] font-medium tracking-[0.15em] text-white/60 uppercase sm:text-[10px]">
          Destination
        </span>
      </div>
    </div>
  );
}

function TrackingCard({
  phase,
  order,
  currentStep,
  progress,
}: {
  phase: string;
  order: DemoOrder | null;
  currentStep: number;
  progress: number;
}) {
  const found = phase === "found" && order !== null;
  const delivered = order?.status === "delivered";

  return (
    <aside
      aria-label="Shipment tracking preview"
      aria-busy={phase === "loading"}
      className="relative isolate mx-auto flex w-full max-w-[500px] items-center justify-center"
    >
      {/* ==========================================
          AMBIENT SILVER BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[5%] -z-20 rounded-full bg-[#d7d7d7]/65 blur-[75px]"
      />

      {/* Ground Shadow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 left-1/2 -z-10 h-8 w-[68%] -translate-x-1/2 rounded-[100%] bg-black/20 blur-[22px]"
      />

      {/* ==========================================
          FLOATING CRYSTALS
      ========================================== */}

      {/* Top Right Crystal */}

      <div
        aria-hidden="true"
        className="tracking-crystal pointer-events-none absolute top-[5%] -right-[3%] -z-10 aspect-square w-[32%] select-none"
      >
        <Image
          src="/assets-v/crystal.png"
          alt=""
          fill
          sizes="165px"
          className="object-contain opacity-85"
        />
      </div>

      {/* Bottom Left Crystal */}

      <div
        aria-hidden="true"
        className="tracking-crystal-alt pointer-events-none absolute bottom-[7%] -left-[2%] -z-10 aspect-square w-[30%] select-none"
      >
        <Image
          src="/assets-v/crystal.png"
          alt=""
          fill
          sizes="150px"
          className="-rotate-45 object-contain opacity-90"
        />
      </div>

      {/* Small Floating Crystal */}

      <div
        aria-hidden="true"
        className="tracking-crystal-alt pointer-events-none absolute top-[22%] left-[3%] -z-10 hidden aspect-square w-[11%] select-none sm:block"
      >
        <Image
          src="/assets-v/crystal.png"
          alt=""
          fill
          sizes="60px"
          className="rotate-45 object-contain"
        />
      </div>

      {/* Small Right Crystal */}

      <div
        aria-hidden="true"
        className="tracking-crystal pointer-events-none absolute right-[3%] bottom-[24%] -z-10 hidden aspect-square w-[9%] select-none sm:block"
      >
        <Image
          src="/assets-v/crystal.png"
          alt=""
          fill
          sizes="50px"
          className="object-contain"
        />
      </div>

      {/* ==========================================
          IPHONE FRAME
      ========================================== */}

      <PhoneFrame>
        {/* ==========================================
            GRAPHITE APP HEADER
        ========================================== */}

        <div className="relative isolate overflow-hidden rounded-b-[30px] bg-[#181818] px-5 pt-2 pb-6">
          {/* Graphite Background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background: `
                radial-gradient(
                  ellipse 90% 65% at 70% 65%,
                  #353535 0%,
                  transparent 100%
                )
              `,
            }}
          />

          {/* App Navigation */}

          <header className="flex items-center justify-between gap-3">
            <Link href="/" aria-label="EVEXIA homepage">
              <Image
                src="/assets-v/evexia.png"
                alt="EVEXIA"
                width={200}
                height={150}
                className="h-auto w-[60px] object-contain brightness-0 invert"
              />
            </Link>

            {/* Package Icon */}

            <span className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-md">
              <Package
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-white"
              />
            </span>
          </header>

          {/* Animated Delivery Route */}

          <DeliveryRoute
            progress={progress}
            delivered={delivered}
            idle={!found}
          />

          {/* Current Shipment Status */}

          <div aria-live="polite" className="mt-5 text-center">
            <h2 className="font-heading text-[21px] leading-tight font-medium tracking-[-0.025em] text-white">
              {phase === "loading"
                ? "Locating Order"
                : phase === "missing"
                  ? "Order Not Found"
                  : order
                    ? statusLabels[order.status]
                    : "Ready to Track"}
            </h2>

            <p className="mt-2 font-sans text-[11px] leading-relaxed text-white/65">
              {phase === "loading"
                ? "Checking your order details..."
                : phase === "missing"
                  ? "Please check your information."
                  : order
                    ? `Order #${order.id}`
                    : "Your shipment journey starts here."}
            </p>
          </div>
        </div>

        {/* ==========================================
            PHONE CONTENT
        ========================================== */}

        <div className="px-4 pt-5 pb-3">
          {/* Shipment Progress */}

          <div className="mb-5 flex items-center justify-between gap-2">
            <h3 className="font-heading text-[13px] font-semibold tracking-[-0.015em] text-primary">
              Shipment Journey
            </h3>

            <span className="inline-flex items-center justify-center rounded-full border border-black/[0.055] bg-[#f4f4f4] px-2.5 py-1.5 font-heading text-[9px] font-semibold text-primary">
              {found ? `${Math.round(progress)}%` : "Preview"}
            </span>
          </div>

          {/* ==========================================
              VERTICAL SHIPMENT TIMELINE
          ========================================== */}

          <ol className="relative">
            {STEPS.map((step, index) => {
              const Icon = step.icon;

              const completed = found && index < currentStep;
              const current = found && index === currentStep;
              const reached = found && index <= currentStep;
              const last = index === STEPS.length - 1;

              return (
                <li
                  key={step.key}
                  aria-current={current ? "step" : undefined}
                  className="relative flex gap-3"
                >
                  {/* Timeline Icon */}

                  <div className="relative flex w-9 shrink-0 flex-col items-center">
                    {/* Connecting Line */}

                    {!last && (
                      <span
                        aria-hidden="true"
                        className="absolute top-9 bottom-0 left-1/2 w-[1.5px] -translate-x-1/2 overflow-hidden bg-black/10"
                      >
                        <span
                          className={`block size-full origin-top bg-primary transition-transform duration-700 ease-out motion-reduce:transition-none ${
                            completed ? "scale-y-100" : "scale-y-0"
                          }`}
                          style={{
                            transitionDelay: `${index * 100}ms`,
                          }}
                        />
                      </span>
                    )}

                    {/* Step Circle */}

                    <span
                      className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        current
                          ? "border-primary bg-primary text-white shadow-[0_3px_10px_rgba(0,0,0,0.16)]"
                          : completed
                            ? "border-primary bg-primary text-white"
                            : "border-black/[0.07] bg-linear-to-br from-white via-[#f7f7f7] to-[#e8e8e8] text-[#909090]"
                      }`}
                    >
                      {/* Active Halo */}

                      {current && !last && (
                        <span
                          aria-hidden="true"
                          className="absolute -inset-1 rounded-full border border-primary/25 motion-safe:animate-pulse"
                        />
                      )}

                      {completed ? (
                        <Check size={16} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                      )}
                    </span>
                  </div>

                  {/* Step Details */}

                  <div
                    className={`min-w-0 flex-1 pt-0.5 ${last ? "" : "pb-5"}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <p
                        className={`font-heading text-[12px] leading-tight tracking-[-0.015em] ${
                          reached
                            ? "font-semibold text-primary"
                            : "font-medium text-muted"
                        }`}
                      >
                        {step.label}
                      </p>

                      {current && (
                        <span className="rounded-full bg-[#eeeeee] px-2 py-1 font-heading text-[8px] leading-none font-semibold text-primary">
                          {last ? "Completed" : "Current"}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 font-sans text-[10px] leading-[1.5] text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* ==========================================
              SHIPMENT DETAILS
          ========================================== */}

          {found && order && (
            <>
              <div className="mt-6 rounded-[18px] border border-black/[0.065] bg-linear-to-br from-[#fafafa] to-[#eeeeee] p-4">
                {/* Delivery Information */}

                <div className="flex items-center gap-2">
                  <Truck
                    size={17}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-primary"
                  />

                  <h3 className="font-heading text-xs font-semibold text-primary">
                    Delivery Details
                  </h3>
                </div>

                <div className="mt-4 grid grid-cols-2 divide-x divide-black/10">
                  <div className="pr-2">
                    <p className="font-sans text-[10px] text-muted">Carrier</p>

                    <p className="mt-1 font-heading text-[11px] font-semibold text-primary">
                      {order.carrier}
                    </p>
                  </div>

                  <div className="pl-3">
                    <p className="font-sans text-[10px] text-muted">Delivery</p>

                    <p className="mt-1 font-heading text-[11px] font-semibold text-primary">
                      {order.eta}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}

              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-heading text-xs font-semibold text-primary">
                    Order Items
                  </h3>

                  <Package
                    size={16}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-muted"
                  />
                </div>

                <ul className="divide-y divide-black/[0.065]">
                  {order.items.map((item, index) => (
                    <li
                      key={`${item.name}-${index}`}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <span className="font-heading text-[12px] font-medium text-primary">
                        {item.name}
                      </span>

                      <span className="rounded-full bg-[#f3f3f3] px-2.5 py-1 font-sans text-[11px] font-semibold text-primary">
                        × {item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-center font-sans text-[10px] leading-relaxed text-muted">
                Sample tracking record. Not live carrier information.
              </p>
            </>
          )}

          {/* Idle State Footer */}

          {phase === "idle" && (
            <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-black/[0.07] pt-4">
              <LockKeyhole
                size={12}
                strokeWidth={1.5}
                aria-hidden="true"
                className="text-muted"
              />

              <span className="font-sans text-[10px] text-muted">
                EVEXIA Tracking Preview
              </span>
            </div>
          )}
        </div>
      </PhoneFrame>
    </aside>
  );
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[315px] sm:max-w-[345px]">
      {/* ==========================================
          PHYSICAL BUTTONS
      ========================================== */}

      {/* Silent Button */}
      <span className="absolute top-[85px] -left-[3px] h-7 w-[4px] rounded-l-md bg-linear-to-b from-[#777777] via-[#333333] to-[#777777]" />

      {/* Volume Up */}
      <span className="absolute top-[135px] -left-[3px] h-12 w-[4px] rounded-l-md bg-linear-to-b from-[#888888] via-[#333333] to-[#777777]" />

      {/* Volume Down */}
      <span className="absolute top-[195px] -left-[3px] h-12 w-[4px] rounded-l-md bg-linear-to-b from-[#888888] via-[#333333] to-[#777777]" />

      {/* Power Button */}
      <span className="absolute top-[155px] -right-[3px] h-16 w-[4px] rounded-r-md bg-linear-to-b from-[#888888] via-[#333333] to-[#777777]" />

      {/* ==========================================
          TITANIUM OUTER FRAME
      ========================================== */}

      <div
        className="relative rounded-[49px] p-[3px] shadow-[0_35px_75px_rgba(0,0,0,0.18),0_8px_20px_rgba(0,0,0,0.12)]"
        style={{
          background: `
            linear-gradient(
              135deg,
              #a6a6a6 0%,
              #494949 12%,
              #e2e2e2 29%,
              #777777 45%,
              #252525 62%,
              #bcbcbc 80%,
              #515151 100%
            )
          `,
        }}
      >
        {/* Inner Metallic Frame */}

        <div className="rounded-[46px] border border-white/25 bg-[#222222] p-[3px]">
          {/* Black Bezel */}

          <div className="rounded-[43px] bg-[#090909] p-[7px]">
            {/* ==========================================
                PHONE SCREEN
            ========================================== */}

            <div className="relative flex h-[540px] flex-col overflow-hidden rounded-[36px] bg-white sm:h-[600px]">
              {/* Status Bar */}

              <div className="relative z-30 flex h-12 shrink-0 items-center justify-between bg-[#181818] px-5 text-white">
                {/* Time */}

                <span className="font-sans text-[12px] font-semibold tracking-tight">
                  9:41
                </span>

                {/* Dynamic Island */}

                <div className="absolute top-2.5 left-1/2 flex h-[26px] w-[96px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-2">
                  {/* Camera Lens */}

                  <span className="relative flex size-3 items-center justify-center rounded-full border border-[#252525] bg-[#101010]">
                    <span className="size-1.5 rounded-full bg-[#181e28] shadow-[inset_0_0_3px_rgba(255,255,255,0.12)]" />
                  </span>
                </div>

                {/* Status Icons */}

                <div className="flex items-center gap-1">
                  <Signal size={14} strokeWidth={2.2} aria-hidden="true" />

                  <Wifi size={14} strokeWidth={2} aria-hidden="true" />

                  <BatteryFull size={19} strokeWidth={1.8} aria-hidden="true" />
                </div>
              </div>

              {/* Scrollable Screen */}

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {children}
              </div>

              {/* Home Indicator */}

              <div className="flex h-6 shrink-0 items-center justify-center bg-white">
                <span className="h-[4px] w-[105px] rounded-full bg-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderTracker() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState<DemoOrder | null>(null);
  const [phase, setPhase] = useState("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!orderNumber.trim() || !email.trim() || phase === "loading") {
      return;
    }

    setPhase("loading");
    setOrder(null);

    await new Promise((resolve) => setTimeout(resolve, 600));

    const number = orderNumber.trim().replace(/^#/, "").toLowerCase();

    const billingEmail = email.trim().toLowerCase();

    const found = DEMO_ORDERS.find(
      (item) =>
        (item.id.toLowerCase() === number ||
          item.id.toLowerCase().replace("ord-", "") === number) &&
        item.email.toLowerCase() === billingEmail
    );

    setOrder(found || null);
    setPhase(found ? "found" : "missing");

    if (found && window.innerWidth < 1024) {
      requestAnimationFrame(() => {
        document.getElementById("tracking-results")?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
          block: "start",
        });
      });
    }
  }

  const currentStep = order
    ? STEPS.findIndex((step) => step.key === order.status)
    : -1;

  const progress =
    currentStep >= 0 ? (currentStep / (STEPS.length - 1)) * 100 : 0;

  return (
    <main className="min-h-screen bg-white">
      <section className="relative isolate overflow-hidden px-5 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-16 lg:px-8 lg:pt-40 lg:pb-24">
        {/* ==========================================
            SILVER BACKGROUND
        ========================================== */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30"
          style={{
            background: `
              radial-gradient(
                ellipse 55% 80% at 75% 45%,
                #eeeeee 0%,
                transparent 80%
              ),
              linear-gradient(
                180deg,
                #f5f5f5 0%,
                #fafafa 25%,
                #ffffff 100%
              )
            `,
          }}
        />

        {/* ==========================================
            BACKGROUND WATERMARK
        ========================================== */}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 left-1/2 -z-20 hidden -translate-x-1/2 font-heading text-[17vw] leading-none font-light tracking-[0.025em] whitespace-nowrap text-black/[0.022] uppercase select-none lg:block"
        >
          EVEXIA
        </span>

        {/* ==========================================
            MAIN TRACKING GRID
        ========================================== */}

        <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24">
          {/* ==========================================
              LEFT — TRACKING FORM
          ========================================== */}

          <div className="tracking-reveal relative z-10 mx-auto w-full max-w-[510px]">
            {/* Main Heading */}

            <h1 className="font-heading text-[clamp(2.3rem,5vw,4.25rem)] leading-[1.06] font-medium tracking-[0.005em] text-primary uppercase">
              Track Your
              <span className="block bg-linear-to-br from-[#929292] via-[#646464] to-[#323232] bg-clip-text text-transparent">
                Order
              </span>
            </h1>

            {/* Description */}

            <p className="mt-5 max-w-[420px] font-sans text-sm leading-[1.7] text-muted sm:text-base lg:text-[17px]">
              Enter your order number and billing email to check your latest
              shipment status.
            </p>

            {/* ==========================================
                TRACKING FORM
            ========================================== */}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5 sm:mt-10 sm:space-y-6"
            >
              {/* Order Number */}

              <div>
                <label
                  htmlFor="order-number"
                  className="mb-2.5 block font-heading text-[13px] font-semibold tracking-[-0.015em] text-primary sm:text-sm"
                >
                  Order Number
                </label>

                <div className="group relative">
                  {/* Input Icon */}

                  <span className="pointer-events-none absolute top-1/2 left-2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.055] bg-white text-muted shadow-[0_2px_6px_rgba(0,0,0,0.035)] transition-colors duration-300 group-focus-within:bg-primary group-focus-within:text-white sm:size-10">
                    <Package size={19} strokeWidth={1.5} aria-hidden="true" />
                  </span>

                  <input
                    id="order-number"
                    type="text"
                    required
                    autoComplete="off"
                    disabled={phase === "loading"}
                    value={orderNumber}
                    onChange={(event) => {
                      setOrderNumber(event.target.value);

                      if (phase !== "idle") {
                        setPhase("idle");
                        setOrder(null);
                      }
                    }}
                    placeholder="Enter your order number"
                    className="h-[54px] w-full rounded-full border border-black/10 bg-[#f4f4f4] pr-5 pl-[56px] font-sans text-base text-primary outline-none transition-all duration-300 placeholder:text-sm placeholder:text-muted/80 hover:border-black/20 focus:border-primary/50 focus:bg-white focus:ring-4 focus:ring-black/[0.035] sm:h-[60px] sm:pl-[62px] sm:text-[15px]"
                  />
                </div>
              </div>

              {/* Billing Email */}

              <div>
                <label
                  htmlFor="billing-email"
                  className="mb-2.5 block font-heading text-[13px] font-semibold tracking-[-0.015em] text-primary sm:text-sm"
                >
                  Billing Email
                </label>

                <div className="group relative">
                  {/* Input Icon */}

                  <span className="pointer-events-none absolute top-1/2 left-2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.055] bg-white text-muted shadow-[0_2px_6px_rgba(0,0,0,0.035)] transition-colors duration-300 group-focus-within:bg-primary group-focus-within:text-white sm:size-10">
                    <Mail size={19} strokeWidth={1.5} aria-hidden="true" />
                  </span>

                  <input
                    id="billing-email"
                    type="email"
                    required
                    autoComplete="email"
                    disabled={phase === "loading"}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);

                      if (phase !== "idle") {
                        setPhase("idle");
                        setOrder(null);
                      }
                    }}
                    placeholder="Email used at checkout"
                    className="h-[54px] w-full rounded-full border border-black/10 bg-[#f4f4f4] pr-5 pl-[56px] font-sans text-base text-primary outline-none transition-all duration-300 placeholder:text-sm placeholder:text-muted/80 hover:border-black/20 focus:border-primary/50 focus:bg-white focus:ring-4 focus:ring-black/[0.035] sm:h-[60px] sm:pl-[62px] sm:text-[15px]"
                  />
                </div>
              </div>

              {/* ==========================================
                  SUBMIT BUTTON
              ========================================== */}

              <button
                type="submit"
                disabled={phase === "loading"}
                aria-busy={phase === "loading"}
                className="btn-primary group h-[54px]! w-full gap-3! sm:h-[58px]!"
              >
                {phase === "loading" ? (
                  <>
                    <LoaderCircle
                      size={19}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="motion-safe:animate-spin"
                    />
                    Locating Order...
                  </>
                ) : (
                  <>
                    <Search size={18} strokeWidth={1.7} aria-hidden="true" />
                    Track Shipment
                    <ArrowRight
                      size={18}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>

              {/* Error Message */}

              {phase === "missing" && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-[18px] border border-red-200 bg-red-50/70 px-4 py-3.5"
                >
                  <CircleAlert
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-red-600"
                  />

                  <p className="font-sans text-[13px] leading-relaxed text-red-700">
                    No matching demo order found. Please check your order number
                    and billing email.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* RIGHT — TRACKING PHONE */}

          <div
            id="tracking-results"
            className="tracking-reveal-delayed relative min-w-0 scroll-mt-28 py-4 lg:py-6"
          >
            <TrackingCard
              phase={phase}
              order={order}
              currentStep={currentStep}
              progress={progress}
            />
          </div>
        </div>
      </section>

      {/* ==========================================
          TRACKING ANIMATIONS
      ========================================== */}

      <style jsx global>{`
        @media (prefers-reduced-motion: no-preference) {
          .tracking-reveal {
            animation: tracking-reveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
          }

          .tracking-reveal-delayed {
            animation: tracking-reveal 1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s
              both;
          }

          .tracking-crystal {
            animation: tracking-crystal-float 8s ease-in-out infinite;
          }

          .tracking-crystal-alt {
            animation: tracking-crystal-float-alt 7s ease-in-out infinite;
          }

          @keyframes tracking-reveal {
            from {
              opacity: 0;
              transform: translate3d(0, 24px, 0);
            }

            to {
              opacity: 1;
              transform: translate3d(0, 0, 0);
            }
          }

          @keyframes tracking-crystal-float {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(5px, -12px, 0);
            }
          }

          @keyframes tracking-crystal-float-alt {
            0%,
            100% {
              transform: translate3d(0, 0, 0);
            }

            50% {
              transform: translate3d(-5px, 10px, 0);
            }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          #tracking-results svg g:has(> animateMotion) {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}
