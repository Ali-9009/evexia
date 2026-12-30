"use client";

import { useEffect } from "react";

export default function ButtonHoverEffect() {
  useEffect(() => {
    const effects = new Map<
      HTMLElement,
      { layer: HTMLSpanElement; animation: Animation }
    >();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const POINTS = 40;
    const FRAMES = 24;

    const angles = Array.from(
      { length: POINTS },
      (_, i) => (i / POINTS) * Math.PI * 2
    );

    const directions = angles.map((angle) => ({
      cos: Math.cos(angle),
      sin: Math.sin(angle),
    }));

    function handlePointer(e: PointerEvent, entering: boolean) {
      if (e.pointerType === "touch") return;
      if (!(e.target instanceof Element)) return;

      const btn = e.target.closest<HTMLElement>(".btn-primary, .btn-secondary");

      if (!btn || btn.matches(":disabled, [aria-disabled='true']")) {
        return;
      }

      if (e.relatedTarget instanceof Node && btn.contains(e.relatedTarget)) {
        return;
      }

      if (reducedMotion.matches) return;

      const previous = effects.get(btn);

      /* Reverse Liquid Animation */

      if (!entering) {
        if (previous) {
          previous.animation.updatePlaybackRate(-2.15);
          previous.animation.play();
        }

        return;
      }

      /* Resume Existing Animation */

      if (previous && Number(previous.animation.currentTime) > 0) {
        previous.animation.updatePlaybackRate(1);
        previous.animation.play();

        return;
      }

      previous?.animation.cancel();
      previous?.layer.remove();

      /* Cursor Position */

      const rect = btn.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const radius =
        Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y)) *
        1.3;

      /* Create Liquid Layer */

      const layer = document.createElement("span");

      layer.className = "btn-liquid";
      layer.setAttribute("aria-hidden", "true");

      btn.prepend(layer);

      /* Organic Wave Settings */

      const phase = Math.random() * Math.PI * 2;
      const frequency = 3 + Math.floor(Math.random() * 4);
      const intensity = 0.2 + Math.random() * 0.15;

      /* Generate Liquid Shape */

      function shape(progress: number) {
        const envelope = Math.sin(Math.PI * progress);

        const points = angles.map((angle, i) => {
          const wave =
            Math.sin(angle * frequency + phase + progress * 5) * intensity +
            Math.cos(angle * 3 - progress * 4 + phase) * 0.15 +
            Math.sin(angle * 7 + phase) * 0.08;

          const distance = radius * progress * (1 + wave * envelope);

          const px = x + directions[i].cos * distance;
          const py = y + directions[i].sin * distance;

          return `${px.toFixed(1)}px ${py.toFixed(1)}px`;
        });

        return `polygon(${points.join(",")})`;
      }

      /* Liquid Animation */

      const animation = layer.animate(
        Array.from({ length: FRAMES }, (_, i) => ({
          clipPath: shape(i / (FRAMES - 1)),
        })),
        {
          duration: 850,
          easing: "cubic-bezier(0.45, 0.05, 0.25, 1)",
          fill: "both",
        }
      );

      effects.set(btn, { layer, animation });

      /* Clean Up After Reverse Animation */

      animation.onfinish = () => {
        if (
          animation.playbackRate < 0 &&
          effects.get(btn)?.animation === animation
        ) {
          animation.cancel();
          layer.remove();
          effects.delete(btn);
        }
      };
    }

    const enter = (e: PointerEvent) => handlePointer(e, true);
    const leave = (e: PointerEvent) => handlePointer(e, false);

    document.addEventListener("pointerover", enter);
    document.addEventListener("pointerout", leave);

    return () => {
      document.removeEventListener("pointerover", enter);
      document.removeEventListener("pointerout", leave);

      effects.forEach(({ layer, animation }) => {
        animation.cancel();
        layer.remove();
      });

      effects.clear();
    };
  }, []);

  return (
    <style jsx global>{`
      @layer components {
        /* ==========================================
           EVEXIA — GLOBAL BUTTON SYSTEM
        ========================================== */

        .btn-primary,
        .btn-secondary {
          position: relative;
          isolation: isolate;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;

          height: 46px;
          gap: 10px;

          padding-inline: 24px;

          overflow: hidden;
          border-radius: 9999px;
          border: 1px solid transparent;

          font-family: var(--font-montserrat), sans-serif;
          font-size: 11px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: 0.045em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;

          cursor: pointer;

          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;

          transition:
            color 0.4s ease,
            border-color 0.4s ease,
            box-shadow 0.4s ease,
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* ==========================================
           PRIMARY BUTTON — CHARCOAL
        ========================================== */

        .btn-primary {
          --btn-background: var(--color-primary);
          --btn-color: var(--color-background);

          --btn-hover-background: var(--color-secondary);
          --btn-hover-color: var(--color-primary-dark);

          --btn-border: var(--color-primary);
          --btn-hover-border: var(--color-secondary);

          color: var(--btn-color);
          background: var(--btn-background);
          border-color: var(--btn-border);

          box-shadow: 0 4px 14px
            color-mix(in srgb, var(--color-primary) 10%, transparent);
        }

        /* ==========================================
           SECONDARY BUTTON — OUTLINE
        ========================================== */

        .btn-secondary {
          --btn-background: transparent;
          --btn-color: var(--color-primary);

          --btn-hover-background: var(--color-primary);
          --btn-hover-color: var(--color-background);

          --btn-border: var(--color-secondary);
          --btn-hover-border: var(--color-primary);

          color: var(--btn-color);
          background: var(--btn-background);
          border-color: var(--btn-border);

          box-shadow: none;
        }

        /* ==========================================
           LIQUID HOVER LAYER
        ========================================== */

        .btn-liquid {
          position: absolute;
          inset: 0;
          z-index: -1;

          pointer-events: none;
          user-select: none;

          background: var(--btn-hover-background);

          clip-path: inset(0 100% 0 0);

          will-change: clip-path;
        }

        /* Primary — Liquid Silver */

        .btn-primary .btn-liquid {
          background: linear-gradient(
            115deg,
            var(--color-secondary) 0%,
            var(--color-secondary-light) 50%,
            var(--color-secondary) 100%
          );
        }

        /* Secondary — Liquid Charcoal */

        .btn-secondary .btn-liquid {
          background: var(--color-primary);
        }

        /* ==========================================
           BUTTON ICONS
        ========================================== */

        .btn-primary > svg,
        .btn-secondary > svg {
          width: 17px;
          height: 17px;

          flex-shrink: 0;

          stroke-width: 1.6;

          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* ==========================================
           HOVER EFFECT
        ========================================== */

        @media (hover: hover) and (pointer: fine) {
          :is(.btn-primary, .btn-secondary):not(:disabled):not(
              [aria-disabled="true"]
            ):hover {
            color: var(--btn-hover-color);

            border-color: var(--btn-hover-border);

            transform: translateY(-2px);

            box-shadow: 0 8px 22px
              color-mix(in srgb, var(--color-primary) 13%, transparent);
          }

          /* Fallback Without Liquid Layer */

          :is(.btn-primary, .btn-secondary):not(:disabled):not(
              [aria-disabled="true"]
            ):not(:has(.btn-liquid)):hover {
            background: var(--btn-hover-background);
          }

          /* Arrow Movement */

          :is(.btn-primary, .btn-secondary):not(:disabled):not(
              [aria-disabled="true"]
            ):hover
            > .lucide-arrow-right {
            transform: translateX(4px);
          }

          /* Diagonal Arrow Movement */

          :is(.btn-primary, .btn-secondary):not(:disabled):not(
              [aria-disabled="true"]
            ):hover
            > .lucide-arrow-up-right {
            transform: translate(3px, -3px);
          }

          /* Shopping Bag Movement */

          :is(.btn-primary, .btn-secondary):not(:disabled):not(
              [aria-disabled="true"]
            ):hover
            > .lucide-shopping-bag {
            transform: translateY(-2px);
          }
        }

        /* ==========================================
           CLICK EFFECT
        ========================================== */

        :is(.btn-primary, .btn-secondary):not(:disabled):not(
            [aria-disabled="true"]
          ):active {
          transform: scale(0.97);
          transition-duration: 0.15s;
        }

        /* ==========================================
           KEYBOARD FOCUS
        ========================================== */

        .btn-primary:focus-visible,
        .btn-secondary:focus-visible {
          outline: 2px solid var(--color-secondary-dark);
          outline-offset: 4px;
        }

        /* ==========================================
           DISABLED STATE
        ========================================== */

        :is(.btn-primary, .btn-secondary):is(
          :disabled,
          [aria-disabled="true"]
        ) {
          opacity: 0.5;
          cursor: not-allowed;
          box-shadow: none;
          transform: none;
        }

        :is(.btn-primary, .btn-secondary):is(:disabled, [aria-disabled="true"])
          .btn-liquid {
          display: none;
        }

        /* ==========================================
           MOBILE
        ========================================== */

        @media (max-width: 639px) {
          .btn-primary,
          .btn-secondary {
            height: 44px;
            padding-inline: 19px;
            gap: 8px;

            font-size: 10px;
            letter-spacing: 0.035em;
          }

          .btn-primary > svg,
          .btn-secondary > svg {
            width: 16px;
            height: 16px;
          }
        }

        /* ==========================================
           TABLET
        ========================================== */

        @media (min-width: 640px) {
          .btn-primary,
          .btn-secondary {
            height: 48px;
            padding-inline: 28px;
            font-size: 11px;
          }
        }

        /* ==========================================
           DESKTOP
        ========================================== */

        @media (min-width: 1024px) {
          .btn-primary,
          .btn-secondary {
            height: 52px;
            padding-inline: 32px;
            font-size: 12px;
          }
        }

        /* ==========================================
           REDUCED MOTION
        ========================================== */

        @media (prefers-reduced-motion: reduce) {
          .btn-primary,
          .btn-secondary,
          .btn-primary > svg,
          .btn-secondary > svg {
            transition: none !important;
            transform: none !important;
          }

          .btn-liquid {
            display: none;
          }

          :is(.btn-primary, .btn-secondary):not(:disabled):not(
              [aria-disabled="true"]
            ):hover {
            background: var(--btn-hover-background);
            color: var(--btn-hover-color);
          }
        }
      }
    `}</style>
  );
}
