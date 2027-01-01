"use client";

import { Truck, Check, PackageCheck } from "lucide-react";

import { CART_SETTINGS, formatCartMoney, useCart } from "@/context/CartContext";

export default function FreeShippingProgress({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { remaining, freeShippingProgress, qualifiesForFreeShipping } =
    useCart();

  const progress = qualifiesForFreeShipping
    ? 100
    : Math.max(0, Math.min(100, freeShippingProgress));

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[20px] border transition-colors duration-500 ${
        qualifiesForFreeShipping
          ? "border-primary/15 bg-[#f3f3f3]"
          : "border-black/[0.075] bg-[#f7f7f7]"
      } ${compact ? "p-4" : "p-5 sm:p-6"}`}
    >
      {/* ==========================================
          SILVER BACKGROUND
      ========================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            linear-gradient(
              125deg,
              #fafafa 0%,
              #f5f5f5 50%,
              #eeeeee 100%
            )
          `,
        }}
      />

      {/* ==========================================
          SHIPPING HEADER
      ========================================== */}

      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1" aria-live="polite">
          {qualifiesForFreeShipping ? (
            <>
              <h3 className="font-heading text-[15px] leading-tight font-semibold tracking-[-0.025em] text-primary sm:text-base">
                Free Shipping Unlocked
              </h3>

              <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted sm:text-[13px]">
                Your order qualifies for free shipping.
              </p>
            </>
          ) : (
            <>
              <h3 className="font-heading text-[15px] leading-tight font-semibold tracking-[-0.025em] text-primary sm:text-base">
                Free Shipping
              </h3>

              <p className="mt-1.5 font-sans text-xs leading-relaxed text-muted sm:text-[13px]">
                Add{" "}
                <strong className="font-semibold text-primary">
                  {formatCartMoney(remaining)}
                </strong>{" "}
                more to unlock free shipping.
              </p>
            </>
          )}
        </div>
      </div>

      {/* ==========================================
          DELIVERY PROGRESS TRACKER
      ========================================== */}

      <div className="relative my-2">
        <div
          role="progressbar"
          aria-label="Free shipping progress"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="relative flex h-8 items-center"
        >
          {/* Background Rail */}

          <div className="absolute inset-x-0 h-[5px] overflow-hidden rounded-full bg-black/[0.09] shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]">
            {/* Filled Rail */}

            <div
              className="h-full rounded-full bg-linear-to-r from-[#777777] via-[#353535] to-primary transition-[width] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>

          {/* Progress Milestones */}

          {[25, 50, 75, 100].map((milestone) => (
            <span
              key={milestone}
              aria-hidden="true"
              className={`absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white transition-colors duration-500 ${
                progress >= milestone ? "bg-primary" : "bg-[#c9c9c9]"
              }`}
              style={{
                left: `${milestone}%`,
              }}
            />
          ))}

          {/* ==========================================
              MOVING DELIVERY INDICATOR
          ========================================== */}

          <span
            aria-hidden="true"
            className="absolute top-1/2 z-10 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-[#f5f5f5] bg-linear-to-br from-[#454545] via-primary to-primary-dark text-white shadow-[0_3px_8px_rgba(0,0,0,0.16)] transition-[left] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              left: `${progress}%`,
            }}
          >
            {/* Truck */}

            <Truck
              strokeWidth={1.65}
              className={`absolute size-[15px] transition-all duration-500 motion-reduce:transition-none ${
                qualifiesForFreeShipping
                  ? "scale-50 opacity-0"
                  : "scale-100 opacity-100"
              }`}
            />

            {/* Completed Check */}

            <Check
              strokeWidth={2.3}
              className={`absolute size-[16px] transition-all duration-500 motion-reduce:transition-none ${
                qualifiesForFreeShipping
                  ? "scale-100 opacity-100"
                  : "scale-50 opacity-0"
              }`}
            />
          </span>
        </div>
      </div>

      {/* ==========================================
          SHIPPING THRESHOLD
      ========================================== */}

      <div className="flex items-center justify-between gap-3">
        <span className="font-sans text-[11px] text-muted sm:text-xs">
          Before taxes
        </span>

        <span className="font-sans text-[11px] text-muted sm:text-xs">
          Free shipping at{" "}
          <strong className="font-heading font-semibold text-primary">
            {formatCartMoney(CART_SETTINGS.freeShippingThreshold)}
          </strong>
        </span>
      </div>
    </div>
  );
}
