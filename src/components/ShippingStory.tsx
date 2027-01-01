"use client";

import { useEffect, useId, useRef, useState } from "react";

import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardCheck,
  MapPinCheck,
  PackageCheck,
  PackageSearch,
  ShieldCheck,
  Truck,
} from "lucide-react";

const steps = [
  { label: "Confirmed", icon: ClipboardCheck },
  { label: "Packed", icon: PackageCheck },
  { label: "Shipped", icon: Truck },
  { label: "Delivered", icon: MapPinCheck },
];

const perks = [
  {
    icon: ShieldCheck,
    title: "Fitted packaging",
    detail: "Each vial sits in its own slot.",
  },
  {
    icon: Truck,
    title: "US shipping",
    detail: "Free standard shipping over $200.",
  },
];

function Cutoff() {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    const eastern = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hourCycle: "h23",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => {
      const [h, m, s] = eastern.format(new Date()).split(":").map(Number);
      setSeconds(Math.max(0, (15 - h) * 3600 - m * 60 - s));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const t = seconds ?? 0;
  return (
    <div className="ev-time">
      {seconds !== 0 && (
        <strong role="timer" aria-label="Time until the shipping cutoff">
          {[Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map(
            (n, i) => (
              <span key={i}>
                {seconds === null ? "––" : String(n).padStart(2, "0")}
                <small>{["h", "m", "s"][i]}</small>
              </span>
            )
          )}
        </strong>
      )}
      <p>
        {seconds === 0
          ? "Today’s 3 PM ET cutoff has passed."
          : "Until today’s 3 PM ET cutoff"}
      </p>
      <div className="ev-meter">
        <i style={{ width: (100 * t) / 54000 + "%" }} />
      </div>
    </div>
  );
}

function PackageArt() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const paint = (id: string) => "url(#" + uid + id + ")";
  const gradients = {
    shell: ["#535457", "#27282b", "#1f2023", "#101113"],
    foil: ["#909298", "#fff", "#b9bac0", "#fafafa", "#96979b"],
    glass: ["#717479", "#e6e7e9", "#fff", "#b6b8bd", "#f8f9fa", "#83858b"],
    paper: ["#bbbcc0", "#f2f2f3", "#fff", "#fcfcfc", "#e0e1e4", "#a5a6aa"],
    black: ["#121215", "#414144", "#222326", "#0a0a0b"],
    rim: ["#818286", "#343539", "#151618", "#515255"],
  };
  return (
    <div
      className="ev-art"
      role="img"
      aria-label="BPC-157 and Tesamorelin vials slide into an EVEXIA shipping box"
    >
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <defs>
          {Object.entries(gradients).map(([name, colors]) => (
            <linearGradient
              key={name}
              id={uid + name}
              x2="100%"
              y2={name === "shell" || name === "rim" ? "95%" : "0%"}
            >
              {colors.map((color, i) => (
                <stop
                  key={i}
                  offset={i / (colors.length - 1)}
                  stopColor={color}
                />
              ))}
            </linearGradient>
          ))}
        </defs>
      </svg>
      <div data-part="assembly">
        <div className="ev-back" />
        <svg viewBox="0 0 400 660" data-part="lid">
          <g transform="translate(200 256)">
            <path
              d="M-143 -72 V-92 Q-143 -105 -130 -105 H130 Q143 -105 143 -92 V-72Z"
              fill={paint("rim")}
            />
            <path
              d="M-170 2 V-69 L-144 -74 H144 L170 -69 V2Z"
              fill={paint("shell")}
              stroke="#55565a"
            />
            <path
              d="M-143 -73 H143 M-169 -4 H169"
              stroke="#ffffff"
              opacity=".24"
            />
          </g>
        </svg>
        <div data-part="tray">
          <svg viewBox="0 0 400 660">
            <g>
              <rect
                x="42"
                y="34"
                width="316"
                height="368"
                rx="15"
                fill={paint("rim")}
                stroke="#64656a"
              />
              <rect
                x="48"
                y="40"
                width="304"
                height="355"
                rx="12"
                fill={paint("shell")}
                stroke="#111"
              />
              {[132, 268].map((x) => (
                <g key={x} transform={`translate(${x} 0)`}>
                  <rect
                    x="-61"
                    y="55"
                    width="122"
                    height="246"
                    rx="14"
                    fill="#090a0c"
                    stroke={paint("rim")}
                    strokeWidth="5"
                  />
                  <rect
                    x="-53"
                    y="65"
                    width="106"
                    height="224"
                    rx="16"
                    fill="#131417"
                  />
                </g>
              ))}
            </g>
          </svg>
          {vialPhotos.map((src, i) => (
            <span
              key={i}
              className="ev-vial"
              style={{ left: i ? "54.5%" : "20.5%" }}
            >
              <span
                data-part="vial"
                style={{ backgroundImage: "url(" + src + ")" }}
              />
            </span>
          ))}
        </div>
        <div className="ev-wing left-wing">
          <i data-part="wing" />
        </div>
        <div className="ev-wing right-wing">
          <i data-part="wing" />
        </div>
        <svg viewBox="0 0 400 660">
          {/* The aperture is a real cutout. The sleeve always occludes the tray. */}
          <path
            fillRule="evenodd"
            fill={paint("shell")}
            stroke="#323336"
            d="M30 256 H370 V631 Q370 636 365 636 H35 Q30 636 30 631Z M86 291 H314 Q334 291 334 311 V490 Q334 510 314 510 H86 Q66 510 66 490 V311 Q66 291 86 291Z"
          />
          <rect
            x="66"
            y="291"
            width="268"
            height="219"
            rx="20"
            stroke={paint("rim")}
            strokeWidth="4"
            fill="none"
          />
          <path d="M69 474 L248 294 H279 L70 503Z" fill="#fff" opacity=".055" />
          <path d="M31 257 H369 M32 259 V633" stroke="#fff" opacity=".29" />
          <path
            d="M32 633 H368 V258"
            stroke="#000"
            opacity=".55"
            strokeWidth="2"
          />
          <text
            x="204"
            y="576"
            textAnchor="middle"
            fontFamily="Arial,sans-serif"
            fontSize="46"
            letterSpacing="8"
            fill={paint("foil")}
          >
            EVEXIA
          </text>
          <text
            x="201"
            y="602"
            textAnchor="middle"
            fontSize="10"
            letterSpacing="3"
            fill="#ceced2"
          >
            RESEARCH PEPTIDES
          </text>
        </svg>
        <div data-part="seal" />
      </div>
    </div>
  );
}

// Enable showCutoff only if the store actually offers daily 3 PM ET dispatch.
export default function ShippingStory({
  showCutoff = false,
}: {
  showCutoff?: boolean;
}) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".ev-stage")!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const parts = (name: string) =>
      Array.from(el.querySelectorAll<HTMLElement>(`[data-part="${name}"]`));
    const [tray] = parts("tray"),
      [lid] = parts("lid"),
      [box] = parts("assembly");
    const [seal] = parts("seal"),
      wings = parts("wing"),
      vials = parts("vial");
    const route = el.querySelector<HTMLElement>(".ev-route")!;
    const nodes = el.querySelectorAll("li");
    const clamp = (x: number) => Math.min(1, Math.max(0, x));
    const ease = (x: number) => {
      const t = clamp(x);
      return t * t * (3 - 2 * t);
    };
    let frame = 0,
      previous = 0,
      target = 0,
      current = -1,
      step = -1;
    let dirty = true;
    const move = (part: HTMLElement, transform: string) => {
      if (part.style.transform !== transform) part.style.transform = transform;
    };
    function paintFrame(p: number) {
      const slide = ease((p - 0.035) / 0.55);
      const fold = ease((p - 0.57) / 0.15);
      const close = ease((p - 0.71) / 0.19);
      move(box, `translate3d(0,${(-109 * slide) / 6.6}%,0)`);
      move(tray, `translate3d(0,${(226 * slide) / 6.6}%,0)`);
      vials.forEach((v, i) =>
        move(
          v,
          `translate3d(0,${-6.8 * (1 - ease((p - i * 0.035) / 0.16))}%,0)`
        )
      );
      wings.forEach((w) => move(w, `rotate(${14 - 104 * fold}deg)`));
      move(lid, `scaleY(${1 - close})`);
      seal.style.opacity = String(ease((p - 0.87) / 0.04));
      const progress =
        p < 0.58 ? p / 1.74 : 1 / 3 + (clamp((p - 0.58) / 0.36) * 2) / 3;
      route.style.setProperty("--packed", String(progress));
      const next = Math.floor(progress * 3);
      if (step !== next) {
        step = next;
        nodes.forEach((node, i) => node.toggleAttribute("data-lit", i <= step));
      }
    }
    function draw(time: number) {
      frame = 0;
      if (dirty) {
        dirty = false;
        const rect = el.getBoundingClientRect();
        const length = rect.height - stage.offsetHeight;
        target = motion.matches || length < 2 ? 1 : clamp(-rect.top / length);
      }
      if (current === target) {
        previous = 0;
        return;
      }
      // Time-based damping keeps wheel steps smooth at different refresh rates.
      const dt = previous ? Math.min(50, time - previous) : 16;
      const snap =
        current < 0 || motion.matches || Math.abs(target - current) < 0.00025;
      current = snap
        ? target
        : current + (target - current) * (1 - Math.exp(-dt / 64));
      paintFrame(current);
      previous = snap ? 0 : time;
      if (!snap) frame = requestAnimationFrame(draw);
    }
    function schedule() {
      dirty = true;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(stage);
    observer.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    draw(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <section
      ref={root}
      className="ev-story font-sans text-primary"
      aria-labelledby="ev-shipping-title"
    >
      <div className="ev-stage isolate">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, #fafafa 15%, #f4f4f4 50%, #fafafa 85%, #ffffff 100%)",
          }}
        />
        <div className="ev-layout">
          <header className="ev-copy">
            <h2 id="ev-shipping-title" className="section-heading">
              Same-Day Dispatch
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-md text-muted sm:text-base md:text-xl min-[801px]:mx-0">
              {showCutoff
                ? "Orders confirmed by 3 PM ET ship the same day."
                : "Orders typically ship within 1–2 business days of payment confirmation."}
            </p>
            {showCutoff && <Cutoff />}
          </header>
          <div className="ev-scene">
            <PackageArt />
          </div>
          <div className="ev-benefits">
            {perks.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="ev-perk">
                <Icon
                  aria-hidden="true"
                  size={21}
                  strokeWidth={1.55}
                  className="shrink-0"
                />
                <div>
                  <h3 className="font-heading text-sm font-semibold">
                    {title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="ev-route">
            <ol aria-label="Delivery stages">
              {steps.map(({ label, icon: Icon }) => (
                <li key={label} className="font-heading">
                  <span className="ev-stop">
                    <Icon aria-hidden="true" strokeWidth={1.6} />
                  </span>
                  {label}
                </li>
              ))}
            </ol>
            <div className="ev-cta flex items-center justify-center text-center min-[801px]:justify-start">
              <Link href="/track-order" className="btn-primary">
                Track Your Order
                <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <style>{styles}</style>
    </section>
  );
}

const styles = `
.ev-route ol {
  position: relative;
  isolation: isolate;
}

.ev-route ol::before,
.ev-route ol::after {
  z-index: 0;
  pointer-events: none;
}

.ev-route li {
  position: relative;
  z-index: 1;
}

.ev-stop {
  position: relative;
  z-index: 2;
}
.ev-story{position:relative;--packed:0;height:235svh}
.ev-story *{box-sizing:border-box}
.ev-stage{position:sticky;top:0;min-height:100svh;height:max-content;display:grid;align-items:center;align-content:center;padding:clamp(18px,4vh,60px) 5vw;overflow:clip}
.ev-layout{width:100%;max-width:1240px;margin:auto;display:grid;grid-template-columns:52% 48%;grid-template-rows:auto auto auto;align-items:center}
.ev-copy,.ev-benefits,.ev-route{grid-column:1;min-width:0;width:min(100%,550px)}
.ev-copy{align-self:end;text-align:left}
.ev-layout{align-content:center}
.ev-benefits{display:grid;grid-template-columns:1fr 1fr;margin-block:clamp(18px,4svh,36px);padding-block:20px;border-block:1px solid #1515151a}
.ev-perk{display:flex;align-items:flex-start;gap:12px;padding-right:12px}
.ev-perk + .ev-perk{padding:0 0 0 clamp(12px,2vw,28px);border-left:1px solid #1515151a}
.ev-time{margin-top:16px;font-size:13px;color:var(--color-muted)}
.ev-time strong{display:flex;align-items:baseline;gap:.4em;font-size:clamp(30px,4vw,48px);line-height:1.1;letter-spacing:-.04em;font-weight:600;font-variant-numeric:tabular-nums;color:var(--color-primary)}
.ev-time small{font-size:.42em;font-weight:500;margin-left:.1em;color:var(--color-muted)}
.ev-meter{background:#19191918;height:2px;width:min(260px,85%);margin-top:9px}
.ev-meter i{display:block;height:100%;background:var(--color-primary)}
.ev-scene{grid-area:1/2/4/3;display:grid;place-items:center;min-width:0}
.ev-art{display:block;width:min(96%,53svh,455px);aspect-ratio:400/660;position:relative;pointer-events:none;contain:layout style}
.ev-art [data-part=assembly],.ev-art [data-part=tray],.ev-art svg[viewBox]{position:absolute;inset:0;width:100%;height:100%}
.ev-art [data-part=assembly],.ev-art [data-part=tray],.ev-art [data-part=lid],.ev-art [data-part=wing]{will-change:transform}
.ev-back{position:absolute;left:7.5%;top:38.64%;width:85%;height:57.58%;background:#101012;border-radius:2%;box-shadow:0 14px 26px #14161a24}
.ev-art [data-part=lid]{transform-origin:50% 38.79%}
.ev-vial{position:absolute;top:10.91%;width:25%;height:31.21%}
.ev-vial span{display:block;width:100%;height:100%;background-size:100% 100%;background-repeat:no-repeat}
.ev-wing{position:absolute;top:24%;width:4%;height:15%;left:90.25%}
.ev-wing.left-wing{left:5.75%;transform:scaleX(-1)}
.ev-wing i{display:block;width:100%;height:100%;transform-origin:50% 100%;clip-path:polygon(30% 100%,0 13%,35% 0,95% 8%,95% 100%);background:linear-gradient(95deg,#888,#323336 56%,#151518 84%,#aaa)}
.ev-art [data-part=seal]{position:absolute;top:38.34%;left:7.5%;width:85%;height:1.06%;background:linear-gradient(#77797d,#26272a);border-radius:3px;opacity:0}
.ev-route{align-self:start}
.ev-route ol{--node:46px;display:grid;grid-template-columns:repeat(4,1fr);list-style:none;position:relative;margin:0;padding:0}
.ev-route ol:before,.ev-route ol:after{content:"";position:absolute;top:calc(var(--node)/2);height:1px;left:12.5%;width:75%;background:#cdcdcd}
.ev-route ol:after{background:var(--color-primary);transform-origin:left;transform:scaleX(var(--packed))}
.ev-route li{position:relative;display:grid;justify-items:center;gap:9px;font-size:clamp(11px,1vw,13px);font-weight:500;color:var(--color-muted)}
.ev-stop{display:grid;place-items:center;width:var(--node);height:var(--node);border-radius:50%;border:1px solid #dedede;background:linear-gradient(150deg,#fff,#ececec);box-shadow:inset 0 1px 1px white,0 3px 8px #00000009}
.ev-stop svg{width:46%;height:46%}
.ev-route li:is(:first-child,[data-lit]){color:var(--color-primary)}
.ev-route li:is(:first-child,[data-lit]) .ev-stop{background:linear-gradient(145deg,#494949,var(--color-primary) 75%);border-color:var(--color-primary);color:white;box-shadow:inset 0 1px 1px #ffffff30,0 4px 12px #0002}
.ev-cta{margin-top:clamp(20px,4svh,38px)}
@media(min-width:801px) and (max-height:720px){
.ev-benefits{margin-block:14px;padding-block:12px}
.ev-perk p{display:none}
.ev-cta{margin-top:16px}
.ev-route ol{--node:36px}
.ev-time{margin-top:8px}
}
/* ==========================================
   MOBILE & TABLET
========================================== */

@media (max-width: 800px) {
  .ev-stage {
    position: sticky;
    top: 0;
    width: 100%;
    height: 100svh;
    min-height: 100svh;
    padding: 85px 5vw calc(24px + env(safe-area-inset-bottom));
    display: grid;
    grid-template-rows: minmax(0, 1fr);
    align-items: stretch;
    align-content: stretch;
    overflow: clip;
  }

  .ev-layout {
    width: 100%;
    max-width: 540px;
    height: 100%;
    min-height: 0;
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto auto;
    align-items: center;
    align-content: stretch;
    gap: clamp(12px, 1.8svh, 20px);
  }

  /* Heading */

  .ev-copy {
    grid-row: 1;
    align-self: start;
    width: 100%;
    text-align: center;
  }

  .ev-copy p {
    margin-inline: auto;
  }

  /* Countdown */

  .ev-time {
    margin-top: 12px;
    font-size: 12px;
  }

  .ev-time strong {
    justify-content: center;
    gap: 0.4em;
    font-size: clamp(28px, 7.5vw, 36px);
    line-height: 1.1;
  }

  .ev-time small {
    font-size: 0.45em;
  }

  .ev-meter {
    width: min(200px, 65%);
    margin: 8px auto 0;
  }

  /* Product Animation Area */

  .ev-scene {
    grid-area: 2 / 1;
    position: relative;
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    container-type: size;
  }

  .ev-art {
    width: min(88%, 60cqh, 310px);
    height: auto;
    max-height: 100%;
    aspect-ratio: 400 / 660;
  }

  /* Shipping Benefits */

  .ev-benefits {
    grid-row: 3;
    width: 100%;
    margin: 0;
    padding-block: 13px;
  }

  .ev-perk {
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding-right: 8px;
  }

  .ev-perk + .ev-perk {
    padding-left: 8px;
  }

  .ev-perk p {
    display: none;
  }

  .ev-perk h3 {
    font-size: clamp(10px, 2.8vw, 13px);
    line-height: 1.3;
    font-weight: 600;
  }

  .ev-perk svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  /* Delivery Timeline */

  .ev-route {
    grid-row: 4;
    width: 100%;
    align-self: end;
  }

  .ev-route ol {
    --node: 38px;
  }

  .ev-route li {
    font-size: clamp(10px, 2.8vw, 12px);
    gap: 7px;
  }

  .ev-stop svg {
    width: 48%;
    height: 48%;
  }

  /* Track Order Button */

  .ev-cta {
    margin-top: 22px;
    justify-content: center;
  }
}

/* ==========================================
   SMALL MOBILE SCREENS
========================================== */

@media (max-width: 800px) and (max-height: 760px) {
  .ev-stage {
    padding-top: 74px;
    padding-bottom: calc(18px + env(safe-area-inset-bottom));
  }

  .ev-layout {
    gap: 10px;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }

  .ev-benefits {
    display: none;
  }

  .ev-route {
    grid-row: 3;
  }

  .ev-route ol {
    --node: 34px;
  }

  .ev-time {
    margin-top: 8px;
  }

  .ev-time strong {
    font-size: 26px;
  }

  .ev-cta {
    margin-top: 16px;
  }
}

/* ==========================================
   SMALL DESKTOP HEIGHT
========================================== */

@media (min-width: 801px) and (max-height: 540px) {
  .ev-benefits {
    display: none;
  }

  .ev-route {
    grid-row: 3;
  }

  .ev-cta {
    margin-top: 12px;
  }
}

/* ==========================================
   REDUCED MOTION & LANDSCAPE
========================================== */

@media (prefers-reduced-motion: reduce),
       (max-height: 450px),
       (max-width: 800px) and (max-height: 565px) {
  .ev-story {
    height: auto;
  }

  .ev-stage {
    position: relative;
    top: auto;
    height: auto;
    min-height: 0;
    padding-block: 40px;
    grid-template-rows: auto;
  }

  .ev-layout {
    height: auto;
    grid-template-rows: auto;
    gap: 24px;
  }

  .ev-scene {
    container-type: normal;
    height: auto;
  }

  .ev-art {
    width: min(85%, 340px);
    max-height: none;
  }
}
`;

// Transparent WebP crops embedded to avoid additional image requests.
const vialPhotos = [
  "data:image/webp;base64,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",
  "data:image/webp;base64,UklGRk5hAABXRUJQVlA4WAoAAAAQAAAAjwEANwMAQUxQSC0HAAABsIBt2+Ko1T9ruAzu26bZyslSC06OB6orlRQP1akg1T3BtqQe6ilydY4tV/DBSX1wtujgpLrBCT676Hr+4+efSTL7Hv0jYgLI/9/eTBR72Gy3OZ1u9yCPZ6gkjfH5Xg4EPpRlWZ6rKIryhaqqqqZp2u7oX8f0f7KS/pOV+j8Zi/71bk3TNFVV1S8URVHmyrIsfxgIFPt8YyRpqMczyP1rp/NWm62HKDZrGGWJPexOlzvf45XG+4oD78l/UJaqa7Sd0aiu11PLWa+fj0Y1bbW6VPmD/F6g2DdOGuXJdw902ruLWZarcTvbba7BHq9UNCUw/bfKSnXb7uhJPU4bkHH9ZHT3VnWlIk8PTC6SRnkGu261tWtsDQQx29HX/cDoMb7A9JLF6pb9h/Q62mCv1Q/u36IqJdPf8o0Z/YC7ryNbFJJfky42hyvP+6w/GAqrpZFYHUVnZSyilYZDQf+z3jyX09ElPeGEtjl97hw+pviD2SvW7Yrq9RS+9Xp017rls98vHjPszj45bQUzNOnicOV5n/UHQ+HSSKyWorsyFikNh4L+Z715LofIhkKf+4/7j/uP+4/779/o/lGcEdNy/3H/cf9x/3H/cf9x/3FLJSIGiKXk/uP+4/7j/uP+4/7j/vtvTSIGWluJ2zFwu5XwYOAhKxHEwHQrEcHA9xbixjgGaG/rMJ2CcL5laHcBBbU9rcIsCsNt6dbAWYcD+polaFVGgRgfaQHSV1Eo1npTnvAHCsb4BCG1pc2keFzeOpVlLaSIPH536uq0iYJyQY8U1f8YheXV15qnoIxXaykyTzyclmquLaXojHiEVCI8eZkCdMsvU4dtNQXpV7elBkG6RGEaV65JAfb1FKrVwVZJLmNSFUXr6SfSkpljO0Ws1itpZU6pppitfSMrOeXupLjde2sy8l6hyK31CcmmxTyK3hVicnGWUfz+kJNMxldRBJ//edJoNJuCuHpYkmi3nsK4/tGkYD9IgRx/OgnknqBQjj+acAMrKJhr7k6w/hcpnC/3SajbdAroU10SyKFTSG/ISJhOhymo302UZhpFdfzuxBCWUVwfb50Qv6HILkmEn9VCi95tvg4xiu0fs0y3mKL7RbMNpfAub2euDmfxRWeYax4FeHU3M/WPI4x+YKK07RTiV9qb51EK8tdM0/gEysqbmmUshflok2QexlmpSZ6kQHeYIv0g0j4wRT5F+tkMM3wJNfprE1xXj7VZJniPYv1UumGZ58BGXYbdTdH+vmEhuB0wqnEF3OKdDLqf4n2YQfMA9ztj0s4ArsyY3hTx2YZMgdxDhmyE3DQjWtRAbo0Rd1HIlwsG+DFH7QZ8Droh7IRzoHuLXQ4F/VJ2I1G3n937qKtMY/YF6mg2syOwG8SqWRx2z7ByUth/wGoU7haxegN3m1jNx12U1UbcXWV1EHdUZCNUAe8nbDpQ4LvZ3Ia8EWzykPcMm8eRN4HNS8h7k81ryJvJZjry5rKZg7xVbMLI28BmI/L2sNmHvG/Z/IC8MjaHkHeYzXHknWBzGnln2OjI09lcQt4lNlXIq2JTj7x6NhT63H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x/3H/cf9x//2qpQV4NmwrkVbCJIS/G5kfklbHZirx9bBYg7zM2byDvYzaPI28Smz7IG8km8wrwbmFD1uPuSgaj13G3kTDuhbt3WJHvYXcHs1dRV5HFzF4HurmE/SLQ3W/ALXHIHc80gIQh5yNGZl8G3OU2hpCJgHuLGJu1B24nmhtErjmHtuHE8HvqsbZaMI4UQe1ER2LGIqDV/pSY82WYxZ8mZpWqQeYj5h14CmKTiZmzN+Kr+glibkG6BK4zPyemt38Jrc+6kER0a7A67SUJKgzdA6nK6W1IAruUOjRVy91IgttfLUNSdEpnkgz7Bo9iqHzOrwSSNG1SuBI80aA7iyTZJq4XFx/FzLHlkwaLJFl3HvTsxxvOYuTqsT1rFn70fEHPZiQFNrG5PM8GQmrkIh6qY1pY9kt5TpGk6HY973qkeNbK7cdrGnbVx7evnFn8yF257YiFbGJz5Un+oFIaKW8oVcYiaijo8+Y5u6QRi9s8Z2Dh01M/mvf5jkMXGxoXD23/fG5w6tOFA+3NiUXP6pz78/ufmPRuyaqvvztdbcWqT3/39aqSdyc+cd/PcztnkQZnE7GLw5XnfdYfDIVLIzHdklTGIqXhUND/rDfP5bB1EUjDOkPM/kkvd8FwqWjq2/K8FeqOSPS8Hk8Vcf1cNLJDXT5Pnja1SBpW4O51U7aYQTAptrHZnX3cd3qGS2N9UwKBabIsL1CUT1R1g6btiv71Yf3v1/y9Gv3vH47+9U5N26CqnyjKAlmWpwUCU3xjpOGeO919nHZbG5Fw/ycqAFZQOCD6WQAAUL8BnQEqkAE4Az4xFolEIiEhISHxu3hABglpbtjD/PwFEDbkPcTmf6AfwC7AKA22DI1eB8i/Hb8Uffh8t/jv83+UH7kev/mm9g+0P9z/7n+6/CfyY8q/0P3pej383/CH4r/Aftb/g/3A+7f+P/wvFP4//4X+R/Jf5Dvx7+Uf2f+3/tN/dP23+jn8z/u+FNqP/E/6vqKevX0T/K/3X/Cf8X+4/vD9/f1n+z/M73j/o/8J/lvzc/y/2A/qH/hv7t+4v9h///3V/xvFk/Ff739dPxm+wX+af1z/Xf4v/Nf+b/e/UP/Z/+H/K/639p/g/+j/4//l/5b/Sf/D/Rf/////op/Kv6t/sP77/ov+//lP///4fvX///u2/cj//+7D+4P//H5rNpGecE6jAFAgPxKKUPf86nJ6MOSxmgKTYNKIkCL1GXSwF7vyfIUwda+agcZgIrmhtqNSglF9R1plMS4EojXarvY7iGu14ogfEjNSf+7NwmvTC/55LokC3jM9IdLpjGT0Fnm3IQgrWrB28ACdasHV5V8GezSoYa6bLkw9vMMDheFbza1YA126opK1/23+VTPzkQtV1kiZZTWWNfxHNNaKwIOIIMqInTFH9g3DzjeQQlE7s2xEee6YtuBldfqUgYGgakZQKj/DYuUf1C2HyYwleoyJtJvoMrK37lhplbVtAbwYb6b88eo8NI8F9pCW34vlpOHnM84dsxtsQvO4HB77kaY6k3FSWefOgxPgsgLXZYxyE3+ML1+FAJd7s/QkNEtrCzsPoz4MSXlCY8J3C45XZIUYcvf/mDGgwoiAi/DkIp8pwy7R5mtLij3wgMMQV/3Jm9sB5ixz2nJtC64uycYJSv6LZ4TFeDQPn0gJ7RdozmmxPJP88NDa7Uuj/1VVcFQdqLprRCFb52csz3porC1IJKi3eHvi6jPuExboL2cxB72BbV50I4TOLZfgV/c7BAzlM4mURYBSVA94MsC2g86JgA7mznMvzPLnUT8YTPGs5DRNiQ8MQ4XxJ6KpJUfIglc1Yp4rs52WZmciFitcesTjii7WwTDHryhsy7cTmyKu/Fr8A5qLItn05VKRcBFxjsib9UevGQ5NYi+utjNghwJYbbq42psOyfhHTzgchiwPSXabTt301TbrL9SeNFICgw/vhzqn5tquiRth59PDAT7hpEyGCion0wfYDacFNoQ/r3HITSusV9Kgp92SM/1wg5JfzALFeO1zR2ZMI0/+7xUbN1dmr8Hlg7kiCKFUcALyEAFpxramNe9xahBW8boRRbgWiF3zUfr7oArMmlXf3dK33MBPi6oWWO0Oq17UJfkkOfZ/agUX52l9PLGfOH47ASkknkq0mKWuuYOu26TjZlMqqd0IIfu2dJgf0P5w2qACnCYkww6ZPThx6saMMuYdPoRnsbOM7Lr/b4SfFMemMyGuAgOFfr4w2fyFzQuMzX6aJVEeom2l3/3xrF2YM2KrRRdO1vqMQdAp0jMeCV94H9D+cKtPmu7oR8DniP8HngclT/7wMLG49Z5hNn3f7XIU8fa4NZSCNLnYu2tB4+Mx0Y8hwe/f4lW9cxKHoipMqM+hgm3sM3s+o43ypetd/ajn0tUq4VZFgLfD/tUHT4XRdRghkEQjJtTFxmj1vEEYgLzEmhi4uDIreN1WAEPX2RzC4njMbkMbEPSUzmuzipREIEAwWOQJYmcPZkQAaTvXCw17cTPmXr0zhSA2Iojxxx8x5mrQY9d0GyVsxZK0gOqJK0X7UMa3F+llRD37k2YxNigNqHvsjiu20n3MAgu41kpog4ZQxIQAXhVys3tgAbKPPudldkg6RsoSK8QtM6xpp/p3b9KjcCcqEHfSTctGWIkwmWpU8DEDVjiSVtlAoU7zjX8ixEZP5PPsumXL0NyyKmd7+4v79zfqfntubQ3iCCXPfd9NwNYSbFsuJDDzOyc9tj7jfXa2dkDFPGV8yJPIJ5lc3FyPXL+CEsXxLB2+zgeJ0zORvEOyGl+JrhoMKvB/gtFlvMXPraIVvw4l5n4qmV6hFiXWJIuK0Hmke4kfN0drXx8zMFcVfjiqeEtIkuBAZC5gDxBhfvhDoBaSjqgDvRno+UJUFGdbI+7v2UW7cuIk1tW4s9dG0wkEUD45fm1dNzzFo/YPhrxHT2egsuDnb81TaWp4esBqMfZQFJAbHroG2J66/AYFnKSPeTl5kxXspQ3D5DKsD7GPvUvs1qcRNru9RrY+EAZfcNujCv1k2egagn90FenTUKWu0u0xayMELHgcWfd2qAcqir7zi0hV7pdFlJT2jdOaLmKkzy1OZL33wDncLlUzFNibu+zR0W8sMGpx3H99q5igYQMIH2D+aSTuvjPSUGQzBlBP4pVPx/s0TUQgAy99ZJdCs08tMemPTGsBg5uxiNAd6BMrm9Woj4mu9PrYGl622+4ToAkVusoQ3LiyzGuQ/A8xMmUbKNlCSW81E9D3lE/V1gk+OsTrsvnqnZ+WdAEc9dCff4C2AxmNLjY+loiUq9vKYBzMOw9sXM6DVGibS8KnTNQbQYtPI3bUu05S39YMPm2hHdvP+WGZDjaJ6Y9MelojIEDJo37tEW0tcZ0jSBg1dcETli62H0y0VE+g3/+Sjda/AYQMH45PAAjt8rO9H0EcboY0mRbSWbbLRffvb8nPzOa/ugarjkktYnHAsw3+738UUh0P6H6RoljQ8UIGyXSOkO0C8yUKGttCBJKscGQqISQvJh0agGolA8yydRAJMWiw6vaH8u3anO0R5sWD+a9yCMnFxjC9EaouYxb3RoZMlEsyXCxpm9TfL+FcmPlQ3t0ANNyDb88RzC2jHl0t1pmE3YOyJEiIHcbz9e8b//W/w91rg1wDbtsUig1twv63fQtyuX8V9rsyjZRso2UI84TV03UFMYY2dRPU732laKrfOX82XOhl/2sR5tdehrQbLDka0IDW+sYTZ4QLUANUKLZ0x00SyxyxDq/sfE1tt9I7HVwIjdLTcBY252bPsUHI6ifvQdvcpTRu2yWl99eFbfjpYlotDi7HaEnnniQOqxAXFKE4aFzzd62K+EyxzGzEknd0Tkd86MlKD73jfYT9MezVLVmqoJXszf/E2Fk19U1PI3oGkqVz1opZ7pUhJXtCAzqtfAoVscB52WSLSRRTXLSkmEbBhXqVh7LEDWRD932yvfrQVI4OKGdTdpmqGfYNGlj78L1XeDBbRM+ySPhFvW44dUzcx3487EzAuYKPRAk4ISCOb+MGeG6FwTzjCbyloOGTSwIFx1zC/HoSuMMJ9aEowOptVhMo2lJdQfTqJQlo8jSEgw7iDn4du8VZU7UKVXqg2qwapzNp383PyyN2jkhmhWDGXTZst7ROd//lmWJvfOtdyslyjA9xQAoi5KjqJ2SAbmgAIPgIOTJnFa4Uczbkzv1cYPw1CSY1h8/7eqq+mhVO+yH6C87XFGpaOnezfY0prt7vp31rnzA8JRfkrwaMj8XMqvNHZBWsvevqwNPWnrTzx5XsN3Vrq0sfLshxyWGIPflsZeP6hfYDvKNzgfzrTpH+unzmFLQDQsu9NxoGo5QqMo2UbJ/ZdCJz1Tn//8z1TVPBjewvntUyytl1LvmpuD15clG1NibCFE3H8zE/xNcr3htqs7gXjLcxiQe+18Sxr5XXnExlZH0KkQ2jbeqP0E21aDnrltO9A6odBJp2ZS/4x69n8KibDx5puRsE8/vcxcDD7kab8Ry5DmtSntxvymp2Zsjwup90VTRq1509WpRtTMg4xNmwkWvD2NhPA6oIBnR8OQA0tuV/2tI/zpBweomWbNfC7HOMYIFZ4UMFqVdu0Qnd0DYx2MCLkwsnuC1CCi4Nt6kawUOhbSAwcCwDDuG/PKIGQH7wVOA8+xUMTm/qEgJvL1JeWGI0vJlLoBX9wEWv5xMw97FJCWmlQTHIVcL11f1fjh5I0HY4kZ6z7vc+0vKOctgfDExRlxLZDD1FJNJqCi08DvgwGXJwhU6ggjECzLHj2cAY5BVCUD1SLHzBfMslWAw3Ekv4IdsCnoahYSyk+uk2mUF9WxkVacqir4ZBM+DdaxE6iIelaZfINckbS29M1viNMGKPb5Me+iSOTrxY9N2GRQ/kMiCYEIKoYg/f4n2szfCUFPEcgNomKWAw++dQQYeY9gaay/4d83bVA34CjP5w5MnA3P7EjTRhqEjbLzFWRckXZzXI337LaX4l97MCAOvkBynpct0IgQ+mPTHpjzQ60ilIF+CKIDmi1vxtYZlufwH4/up1ijkhTTrysi+9RD7x2jbjY+mPTHpjVraeRCYCjxwMDIVQQyF2GQ+nuIwFdi4SdZpn7uVHlZYWb/puB0fnydE5m/AYQMFklCOIr/srFp6k53lzbLEKbbtCnOmGgvCWKDbk9HwNuDNtlLxHNTblc5zg1+nI8hyjBjYIvx9GJj3xMRrkqYnni5B6rJXGLrD5dH/+7a4iNEC7nKV64V2T9ekKl/Q1ENKPDYLraqVYsbcREN4OXUMIyhdURCZVAg2qxFPTlUT+2Y0vH7IClbLRm8SW6Qu5CT1JkD/R9Sp56dRL17HXODGRa1jURU8yiEJAJROoprsm6enQpQ+WAgErnFdBidCkMBRl3fDBoIu/oGuCuC4Lh0cuKtTFP1+fkcOK7TfzKd0AG6eNFMcc0TVl/lGBNbkUUbpifoHLzBAVJq5/QuT5MbrQzilZ+87SaKqHmZdA7ztJ5ANli0Y3ylRv2NYdCGI/evBU/FzpVKqYNd37QpNTbwsuPe7HaZJKB2HplCrm1NbukAXZcyVrd2tMXgAA/v/k4b74IzuruPpRGVIvs2VaMm6lWqNFhlOykwLTwT88tP1PiGH/KVAs5CiVqh2DIStg5/bGsX9ApMlrKdF90aYygOsYYjllMqmm69Y8D4mE0iFtHvKi/bC9BuFQ4g8H05d4MqPm7ccuQNO39XKxVh7oSYPB+W9zNKgym91LhuBtfxwEjdGfcL95MoLMLN7ktgHldlVv/wdZtHHVRT/toPIOA5/Xa1M6vwECO5pYDIiL0YAAPLh6Dy036RSbOT60iessZwnWXlkz3A4a9YLIb96ratlDcYzT3+drriQZeQyfV/YHLd5QFG09+vRuzgEk/oilfINOtFtIyMV/HTuns+I7LExp51LhcoAX71rNg79eFiNqmV2sRPCPKzaamvPb+ugMZXzM+UOOWzlfPSzURFoNwIv0gLxvgwJ60MD32+uasbfZko5BEYbpkcjaEVpDT0dVHE+DZaelaxWhWKYIW3oxHYhv1oLJ6tASXU3//dnRDvdI8Eqgk+2Orj2QqE7lFC5Hf50idqGHqw9miy3V7gUZZDgptpwnb15Lko6ooebc1WyKNnhzurozq/m3X+lje8rZAoYTy5TK2TuEHrOivABTsVi+OTP/mAwXSniACvAnMUPkGvmj44BdZagu98urkYqZk5qBF7BELXrbP2Vq5/IJhmuhNBGmTteotN1zRqL5yxAbMIms0hhsiZiNsIuyA9XVT9nK7mMrg5LX+ly5ba8e1yCR8P0S6JubddlzPcuEOETkOZuie2Pg1EWCmV0y5wSjf5TRbzkWAEQoReoG6pQbSbGTjuIvz3ZA0eyJqbe+uSCSXMNf8IwR6i3Yks6zd64Bvy1+/SLt4ZLyXn1NmrlQ13J7ZNyjqjbsBe8i+VGFSOCx72uqGj/nnVDZs4/D4Jugt9KTH0pGKmnzdS038F9ubtaphnKL+soUGQ5BILzS10oJznmmzc45uD+yvEfNISKmOWDDBQSDT3C4OKayfC7WXeR+EFfPIgBn/aleeeDe36oAV21gB9NQjbs5HfkhoyngK6UL8mkrvzOlIo1k4bDQrrFFjKLJDZcHlwsEqYM0Bb7KYPGEWVRniV3juPFWShysACX6HLnmqcdRHJVDX2lvO+Vef+39Ho1WibGmgxeQDUuSuwyIQbn+w7/5NbwathQlj7kkru1cXfXFtKcnHLDQ52xBxqA9EjqI7sD5LnMyHApfOM+mvQrOa7Ra1fQE+h2u/2cSebe342AiYuhsf9EvIKVbRvyfiXJsM1SSCYOBx3G3fy/WjrGaqenp599Q40mAeOUYBvdgOnUPwokU/qsFoX9oZxqc6vrW6sY5StqFhtrri38xyJiwVR9kPhhMHE3n+yfBfoG+HXxED24pHTSgQmHQzWn5j0Csm1WQn4s6Meh83kxFheQBxDonzNQ0HxfC3UjsmTw6jaZ5Nl7Z/+LfpKD8zUtGQp0WkNQPejhk+RdzykHCdlK5VYJs+tdPAUcRTSyV5eoJvmLwDXUUvBEOQKvPWYWnaN5R/9CRJ735/O31t0v5NONDoJVrhb0U5qhmiWPnjiMq+M4rAwbb5s5zg/5ulzacKKW5JkksCeAdFXCwBqdrnO/TuyzP3Wu5rviOP70Nunx5GvIQ5fK9kiVpKtmXBCoG86GNypMMkrC6cwJMH53vDtNWZ45ldCWPmJrrWDN19JQ6mSlCEqMWRxjUqCHjMQOdrHBR5x31CzNM3AHI+/tR0pEdsWOt9CpRBvmW5CT9twcbQbiSiDnVr0P/8OugX49Kcd/gPLpHDaIdWFlED8V3C56T2QYt6mdMbMftWpri7opU14EMV9gQWXM/ECxm2LVAWvZxXVPtM4Tv4WAIUoSPKL9kFB4Bhx4fikhGxLwtkD8ExwvXkl7zzG2JIZ7/e3DUV78b2O0gNMAz6NhnDYsrXc5kqo2616FWSnTBpaVOkLCEqma+qLKTzLwkM/Ht+auvpIKm3Tc/gWNTDiSZOXH6dcbsbSjtn5//pqlKrOS8CPgheGRJFhLH98lRvAU62JySKuqF109yA86xuUwx7Kkh0YfoaidVWSOZJYsI22LZT2MHo/lNoj0R3+0DFWOD2D0virkIYUfwA0fG9H1sw7/W5xwULVzpf9uDgz0KfVty1gH+MD3usyM1qBPYgeMzDPn/SOtz9vaDwnyH/mGzRRkEd1AASifXvbAePKWJpsxHWkpjQwzue7IVeAjkIj/btSCx/rpn3hIDXmJ1SmcdGSDshb6KNcCBUtpn+aoYWkfO+JMucVidFLbne+SQwYDCHLe3p3iFXx6hkTQKL7R8q2YP+7u5bBcCd0jNz3LDqd7QwziOSI0bvYmmqwr5Gfr+phPqwz7UAVLTSxrhb6pHbeY3h/ZUpD/NG2bBA/awvhQBjtthwzvgZfzkfWqMXNyFilkluAF/6LqBu+w1bM8fpNPR+PdWsZ5osqomWD6yPcPQ9UOSpP1NRsG51RrRvCI7+3Gd3WciaNnMMYuVCcXYkHOZNMsZauibZ1BksljaM+yrWRtOO4/hG+5kxPM9FvSP2Zmuiqy0kiuZJU1xnMa3ed5GdoYmxKrzzro5NKfvwLo/Y9VRoe8zt8T7gB7Gi8qmsOS4TmEZ8Na9c5UUl4IF6ZUHtJ/BSDkHjINTU0EVvwjhZXc2S0FjaFnsuNwbizQi17pyHoywpwh+eDYaoHLW979Cch3cEiEsomz4JNG2NMUMN9ZHHW0iIGQ/FBHlvG7zJmNTqqyy0UIJpk4dSRET4sWRPMZRHOIMdYyYiJdd1zjg4ePpfiTbzL5B8yY8zde4ryJDCR6TUEHaopnT2gFxTfc6X2Z0SHpX7sN3pyBGE5c5k1AbLGsT2/iJDIX2Aa6ig3GGJrcIgCkoAhVRiNZMwAdKHjVHoGkcKc2QCFmBREP4zpE0pUnGSPK7Yd+fVNg9xBKLv/5/03RZqW6HRfCE7Gsw6ZDOqlKGOrDbCBJlXl0LNIZdYHDkainOsvtHomM2FimrBgRgR+yWExXUZAQqrF3VwHEeGbFtXKqAqPaPhxi4sMxvVidQic52qAqfRjZ2puAu8pUWE+TEEmy2+QZaU4ekkfy4aVMteZ2JNTD1XArIH3r6U1qxpka7CmygGPaqSJgCxZhOUTEVGbPT2PnmPYr1XGTUVHfT+YlDH1/yWFoJPr8ioUCNUqi6yW7M62vJI49YxQdpb5/pjyMXwRriPauu0D0wFJIzRiA9GybMDsluyKHUT/ZzTFXOYojZ/Lofw8V7uVPfUDpsv7kjVoZmhGEdyvuKT5lJ7iKF8VltkolF3M6hiwOioJOkbIbGLiDn3iD+ALcCk1bhaDnUinPS4EtJ+HbWrQWrhf6sSos6bw0WCY4Q7Elyp4Q842Mdu5ljO1t3gg5d39pwPn7QEViEj1jKYIpwLL0iBJEYQ/s1DHvvcFPj1uw+05B8KEV1v81obR4fyIS+uzAN5y6UrmXoi46RXNxb321T1Ma+M/FGlnBmyMQz8w03lQte3zAr5b4Jnf4wq4g4qOUfmgheDzlcAbZmvPVNJxx266oFCVGS+vMV9gRCwAKwNEF/OjHhhjy8KjkXc4uYjlt/ILLR+7HeUIaoN5Iv74UrxJx7hNCe7AaLq9w4+9GHLlsGXMhkpZom2UerfktvOkU097AslohyTtQGlOYniaAUPcswsLaBlZg/ECO+zB7Y00TtIeF32VulxAQFzCVS2dHqQvRZgStRS5W0wpNP8BVaMqk298SXuMeoWTU7YV27DPvwULv1nkdmwmm/sUmhY7aQtUN3ojh0rxPeaVGok8C+1OXtTE71BDeAkpK3xjPC0mEKTF+EMznd0hWZDhFrOp8nr9VQjAjsSAS5zKa2RK5DKTv3oiAeA1paor36t7xLMypeZmNWMI9GCGpmMxTNsx5hESDZnshGOKnZNrkom2ztjXFsAWvySx463BsdCp2GOycGap+gqLgpNR09DL9qxudpAd4yf0wIZkIsrVC9JTRkBQVhLr2BY6h/QRYXYPg/+Eqx0FXn2/xR3AUFQDCKLxCB0un8G2H6nuv0SGV0FJpTDkQA/pZqU4bOs7O9rKTLqI4nApSvOYav3U0IORE1EIrQSUhHAv2akE8nvQN92fDgWahV6s7Df1y+tKG5djMdD35Z1dcRSo3czY92RM1yZnddu8//F7tri9ZXOGHa1XaUtpDU//U6X9UF2T/mmRReu1wyKcg0t4c8TiQABIl1VrLKvjftEcXR7P/cgHgG6i7khMnKAP2boCzFJh10FwlFfFWvebLbtrjj2A9nCPc51qbZgcDu+TOXVxu/aAbHYwsDCn0+2JU+QdULWlfSCfS/EDfuKoaWkO5tyUg3DyPvxtkYAZXui/FxLAIuOE/jP+FSdOXGtxNiNhYTy9IXRKxOKXhbAkwyaOwtwiN/95ROAsqQVPenkoR3EO82lZuJJb0x/fCdppdr1HA2OdFxLwhXCUQdFtyBt/KGmltnNOvtmZ/OOd6PUHPA9FGkN4aUnYOsZ/yhIlD5DXlN/qrlAm0mkpjDdNDtIsQFEwt1dnrP04UaTOVafut1a1iFUzRFSXZN0KKudCKUYGsZmwIp90iQ5dOWmwZ36DlM4sOkiDb6z1obt0PIx36aAu/y1j8/WDzWgIUGz8XVyKJP/iQDFy7mQcFDj3tZuUqaqeTx8gI1R6RV5q+TM8NnaV0nnKf19VLzXHFGJiz6r34SLtkXO33ifP4iJKUkhAoF55ud7jn8EImz1w4ijiagVH1yv/FiCKee0qRcURJhtj/eyUDteFulsofAQAWZRRLol8uRzcLknnpfqa2vKhD7iftByRNA1sx/Ju0ZYdDPWlogCNAs8Z24MqsUru8puecViTEZvK11rJgc7jx8y3FjTsOuyqoV6y8LFdDqhNss2yUWONHxj+xMVmuhhvJITxiPYWRhu7GNx/7X8x3QSaklQ56/1ms6H73GaJcwrLK7vtaNFQP/9b3af85M3SA4rrB4QCDsBCr/61ZrTOVuABBQ4nErlQLZ9mQZGIIUSwQDa4krKm50gh9kT82iaR/ZZoCMI166GgCczy3I5dOVfqBA1OgxJqw9KODPB6/kDLEINn+NpmuxCwJx7jyORvrDM1rDFA4DChMJ/9ntEnBi0EuStnDwkgMrZ0tUWs92P9iGcrfMLBjYSVhlB3UaI/Yv91PoIRW4s9IqI39ytm/ztUE/a3yLeXnPDeDDxcqp9euatUAmi9MvxYQLR0dyI35quhaVhv7lVLmDaJTR4+7V1uy744siKvHHuNjaDUtJ1p0du1t3zqh8wuF9l03da+GJOqBj/X7gGGA2IT/vvL9QAAD0RjNEL9hgG76OZCDLW6im+IRLK4SIgKeOZoXxTRiIKOmQkn92632dQ6WzM1PWmXyIZvfcX3DPHHIlkAXNzN5YN/XRMvbEm38R93qFTqc8KIKH05H/2dFyUUoJU/vOiuG0n5IxrXTbfPDfgxiMBCYj9gwah7AfU5fTdbFInf6bokbfT3r0e9XpLOS+iC0pW1CP4G33qpiouoBX3MhhWVOcuvR+xdkh/9PUqFrODG3oOMEQRXp+/vo7/Hw5oVdoAagiXyJtv6/zokT+Knm6rhNDkh3BzUwmi7Sc0lygtZ2bhcJzO/EyFmiyJ0Ti5grbSHZGJv9wmvaWe1LPLhMmq3eRRhRCOtBQFYaOhKV23A5CLb0buTA1qZ50kXhTe4MciYQa//usi1YXVeRKdaQwzZnJ/39D2WiFzw6hoj1vVwIFr29H6AtCA9XpHUoZd3gmK+LRLKaCQhkYwrHeNRPkacOOqwMYMWMZUGDuRAZZbdJ9rs3xtEFv2gkEj2nTvmTHWGTayr4Zn3yHunNO9UZFJLTwbiAbSnvu1kIYUfw01nsaBFt2b1y8FvRoWs8sE9b7zLs6n7Gr2bpofA9cpOZ9ybV51TlkhkLHGa85FjzOtgJGtXnzQgEiAbhe8Ky87Mh1VDBBN2HrXgX3DwpYpaF9LaMX/OMBm9hTiVdLmWOd4FfZ8SdK7I7FGZZmt8cQWkIjt3xcm1a83sglkyvp1x41l0BK0KD/PDtNtAwrT+P2KngZ2/l5oVg1hYonlUJfIutJqSlCUWJ/V1N2M8oNuqL9jGwHTroOGxlvopH6efkYVMyK9mbY+Oo/eNCn+w/tsMZ1VEFQ2Z8z4P+B0VW6Ezz//Y3lywTm5FfnLxJU2CMEfvexAU0MjqmggoU/6ZtibiDSYqw8kxr3U8EtGlQ/O3w/6kdvQOFHPThXyy1q0ygkfjpSVosyta9fut2yu59Qwli/SkGjAftjH1p/vWfRwruFnv73r5OOdgt456pAuCClBPOlmNVlaV/ddoMJ6zWp/1dxbG5iiIZcAM4nt4xejR8KnsXPIOauVtV8gQPhLEXbOzFMYZ8VgHBJ4U8Rh2AnL07p4f/no0EBDwEsxL5CNQGyw1X6nL1bZIWYLHduKAjjlQWT4xunQEfQb9KTaNyQ1UtoPMrEebPD1DkpbekBgXRVGd6/8cfTJLLQdMKqz+rOU3XPWnBbR+xeFaHjRJ0IlDyxA/SQqPDCPzv7mQrS/iSBI0gjme8X6Pm/9kLaEp4cYUOmLTo/MgVyVVmMDASfWnxnCaVIB1iRxyRB6rBDTBrhQ/9WsgbPWdV87e2rIk3kpM83VOVeYYkXtkWsb/iM4eIaHqrgJUaTMK1LJhN8/TLIxclRuC6YwAMWJyRmR4ve3Ckg1KhW8rHhXTKICxTo7geUeVuQahQF0E2slRe5ac8rtsf28YhyhTXCHYgIFNyKwI7VKuPqYUUtTtB8VEikf2i1FOjRyqoS++OeulHIVPX//kWuCMN46vXiKF++IbfokGSFk/Wq0gdFEUb2gFXx0pNhHp9r4jtmPfk/codXzRQk2QYECJf+0MqI1KWNKL/ONpg4ehYtQBfP9/KQsCDtZ8z4j7Jblh0ZQ5hmtGyaO6N5FCDEOa2tevPNGPdioHTAc29P8MrjyDU1EDm53preMudOddGEUoiyvHHFKVqvf7iOGMKpAwDO6Gn7ayBIXVFg5yL/1fpf0hFbKUSJGpGbKYrgrxdj+lXXTscF5ljdbgqwTyxEPs3kFW/j3PApn1mKeGnfz+4rECuOPmrvuIv/Gs/8A6Udw3XmmHmFBdWqNc0RugABlbzbH/n7GjWbAfDYUd3BFV6BNqdvcCdkPc+/5mjSmr19v1Q9bT/Aug5/nAIHlmHKpjDuURF9L7tp3e94HSM8id9hreQVAgJDyVQ1+y1dSnTeFIdsA2MART907HLDMozWZ0kfbrBBTo2HyxJ5EEBBlNwxx+WUhAIScbVbSxJl41eMT+gv2VsKjatnHUmYg+3oGKx6UZf2erKqhSx+mNW+82ps7qEupy4QBncJq2lJvUMy2b1LGTKKrnYgDAjmJ8DB+PW6Wnr3vn7++PGHOMMcTC4mNaMV3wALBgSPtqARXPeBsLohvDbmuamQaDNU0oHJoAwlbpsdZz604B8MAPsFQjfhtF4hhz5Dm96CwxhwOg1VXH4xXZqkQO5oi0Jd4O1cEfDnJz1GMFNwVsAj9BFIlK88XmxqqBTgEZaoEl6RtiTsH4I/L0sZ2IN0mez8gbdz06vvdGkRNTGyyFBLcbkbm7ESA78afMYHKfcumxR3cZmfhSN/FfdTcjU+eI04/JBYq7UFFk8yBPr8CIpDBKnb9apwr7/xE30QKgLsHFPUCt0J4AgE+NQ1ze1omnBAn8i5FpC8Pa+qHEUFOO/QyDxdLAT/MYUjc3qSj08g1mEIoZCKor65TlTLGP/7jN11tJ8VHRmgeqHSU6FBNeAIMYFyuTmqhoPkhA966b6/5aWm8BT9Q1ciVMX8FKQsGIwVsNCfuvhqSPm64NAlHqVslF+BchWljtcg2inuElU7JUz8vQF3AzZnEWuoxxBjLdoIYAATBtois12nF0s7R/kAo+2c4UhLBOVYtHViVoNkFbRyaivoJBw4nby1HNlxUbucoXY9N1Ilw7363Z0Wx17F+X/PJuDTETzXppjwg+Emg3L/sogVFwz8uzAlwaXb54E4Z/v/dDqrgLzYbH3WRF9VPKU2XPdkjBrXTw4r7wkjE0vlVChE55mgewkk/Om7Lxtf/Uf1x4QmgbB2Ek1JZroe8ANj/cprEPUh6iXnGMtZOUFN5eUe4/EJQKKHK9p/nNRSxzrhKo3hNioTs6d1r65wQCduYs1j2JH8OhI5qgnMN9m966TIWo7VGEqVnHW/HMTSW4Joj6HqnIvcKgfSakSCllEuMWWKOTIboL0LQ8gOpylRKii2ofvX//CEBGkeL7vuihn1olu2BrEIWIe94XWvmmdgLEl1OMtxDVWWUHacrfS3St6MWf9terLXh2pHSv3S6S01QN/dAfijNh59laW1YUBEk/r3lXpMkGZ+OkW1alZsIEtLJUY+tpyPKmSSX9sDtefbaWb56YUIFhJBiES3YDP4ziVACQnSKL1fcEzlY+qxoP0RE+Gv8awY7itZO3IcoT/hqOHviS9Q48mR45pmc1O/AFGnfVwZm5vtJSJqVtfGyv4VOfdG7hT6wjknfpJXEcGk9GcNmT5w0xT2KeM61iaetPAhpgfVj0mJAYwPZUQBEC4D/ZDW3+UCYlgMAHnuFFnIzByDuJ7zPbJqEsCQf2ZGM5/VdThtLzTze013tYWYHcrge+EXiut5aJEK00ll4vQEfcioOpdATFQaOEi5zQQ5RWL38Aw0yBtc2aPFubklsBfubtpm9EmQ0ukLoEYjVvMl2P2VQdJd2oipxfiFIzp7aSC0O26I6DndS6V53+stkCAIuQyRH6Ni/6J3rsFHGShjyP2Gs7bI4Ej1ueDOGI97cPd4H7n0KdFcPPH6vmU/Moyd0FP9+J6QcKwEZMuwpioH7d+JpwSn8PA67xBF0ifRsdTCls/iTZTY8fQLKkY/JLNcGbKN8ge8di8ON8zBzW91fAESjV8KUdpd8A4KW3N11RWeXLnNs+22h88LtwGWfOVIDTrAguWG/mrQOpQySEW5DqDNrIBNT4sWddD9uUOz4nPIOhfrbys1Xrx1YZD/F1MgexUVw2dhub5Sp5/aF3XL+gbOvMXVWvOAjbtXiYoQguCHKqJ40/RPIuSztK84KBQ64xgIe03Lmpii9clEkLeAMzwteNBwpf5gnSvpxbgno9DAMom6Qqq3JUlrLqx0xLAtrW9aT5pfEse4xGGLaKr3T3V3UEXYJozsM7CruhjTWujRAcLCEUdmKfPN4sJrsdTuR/zMdtAB1jdSZ0xSTSl4PakwxCxjxFj70VjSZOh5uCCArDLvgRUYubxq2GywcdcyQnLCyHgbEOj8B7aVHevqsCsJMpoivlhlL+UWnWJ9kEQXT9J3WYi9f4Bv49PxpRHz7ITMISX9+Gc9ZlvTM897PXZYT8ss83ITm3a5nfQ8VkYIA5KT+eU57ODQZjRTokiFWxRvVC/506yxixiNBP1zNznnKKOYFIuH8SjdEKo6fs09h7NztK+rjIsQZaPVa5gdVW7ZHOcGaFD2WaBBupLXG8bCZQk/UoOCYEZQwXLtsUAA3tm8nAche4y1FKz0Aala0L0NBtF2tI3Oo4pt7TlzdE4xI/nphfaa3OoUCKdKrFD1kV1xhNoxBhFfb2uObS62P42TVfZYFVIWN8NL5U2MkY4gsEZIof7NqkRQ+O/evIBAnpQeaIzfFHOU+965FwPKmBEEPHIPLX+Y8ErOQzcPnttSBLWDlt5Fqae8qLHM1s1S1So9cfV8QRFeiqqNhOEpUBFWxdME4r2sGSnSs0KWAYdEH1H78lgqelnbTe8N53Y9JsYSBUqzPJUViFEBR2Bx+/0H1UORlpzxNSYWAvCudPq9KN3YS6n/XYS2JXr7JhwXTCPK3ZxHYGLe//UPYtKykSJ8dLndodkgC5eyjMbtUrBRmjmIoKF0+eSWAWwCOTldlD51zj7YRLybW1LVs9BBh8GvllYinTQzmvrlB8J6K/tDX01+HIH8cvmz6ZyaAIELtJ1dKtUPvi3709NSBdxTpkEBI9Wx9nNmu30Ce6JNxRkAlAVPk4jC6iwicijXZVjEmACPCUDsobu0y7npMbpWTCjMzTZ6bOszVZ8yGc/Z4JXYe7TtH9sHOHf2LcLNPQ5lri8l6ZjpDC5m/aXshiIxyrNp+kqkDVEMthZDFHFS6WIyXvZd+3wykX6AvVSHYO8DkVzVpulb+AVPc8OHpJ26AuE5mO6VPWjflLjeC6xu6grAPZbolKx2utvBsc+sCiMHj8mmOkB+/8e32VE+kQ1jP8o+UsJ6RHFnUpnFCyroo/LqOn0osw8dCavnICsFg/zochAG+0xJs4EjQRfyQTfbXahHfYG9xXwFkbuUNOw0AphtHR5shRZbY3R/9PxOJc3qxBIpyWTWpz5ukbGhTZ6hOqz/q2RoumJkMQQmNwZekVals0mQQf7FSSfhwHHpSXP3SHexK3VqOZSgdaKYt5AxgOGXQ3B9k0XTEAwfyffBcAa43TuW5l/eH4E+Llv8HCbVz8BSEZeFRR6vHMkt8JOvNrqUPr+OKDAHX/oVh8Py6JmBgAjas/L3FP5cCJlGEJwdzmRkXlKIoEMybqjjLb9ZIyBhPiFGUMZRcdXulWzdpzldWPjeLmfWUiTJ86iAVy+OmdMHVfzjKwEusk115EqL/UgnQRx/cl5XTV4PJI8m97qLSggHkgQgrng/dCWMr5nvOPsoh5X94G6HCHTYOydHYibQzfRjUa1p/KUD8qyOFd93MD9LQcWNNqf/q99nn5hgaM07IFgyikNokZD0pO0PrbAv8S9xTs+o0qaCz3+2nt6HDwwNevVA9v8d+TSsvsYWmSXJjMOGz9xm8XsEVuNL9nMfZe/IYuH9UsczvVF0pAavXLWXGB5ijBePcGIoqTz0ekWxFFrC4lcFMoaC7mvavLak5uq/8LgyJSFvsys5FqhfRUyPxbpE48eFCkK93oXm7OPQ62Qvjn85PAeGMhms/9CtSve04hOxanOAmD/JuXtsgeejoeH4hSK8LvAbkjy1mUAvOibU7C1IF32puBGw5WdjH8eNEhbEJLiGG3rfqqoe85KKXDNtsX3tA/He90WFj/QPVgoUMtHvk6AzKiWWlCBCjkMimqGlBzhOcnStAohAsSPRY6qqwZPEyNsZGheeBCHtzbFUN4+4FVMJb91NiU2mx5+yMpkM1k/stGhaGFrfOC3iZzD1aXmOiu1FDforeUxPpRk+4AMXedA6Cnvbh+pLVOcz2KwQOkZWWr4PQEk2PppIAN7q0khbr3dzSUG23R5kBiKAiO+X+GCXqTnUv4rVva1VqGltAYahPWccjp3vlXO68DWt3uvagGaAhEQeCZVG6zoKQyyPR0tGpBJ0qsLc5kAjssekR5CxcYGaIOQ5zuYRjO8QsdCXDJciHk1mBOl/BtmLNZCUDED6N+o/lKiupCce8ZsgpbyxAjmBIZvIfg+lId+UeOmqr7wBDmiw8qXAS3OlfcdO98X2mgLBZ7AlOXCyPybiQZfdUpK6VoN4MoVrUAZeqdSnsz1jpnLSm1nCAVZ5GAsVNLl67gVj+nOm7IrUYlSHjXzMXK8ItktcZswgmkpGD/6hQjkLY5W2f3sYVlC8fbE2P0aPaewF2mRLK2HYEjTsD1QdKksRnyOA7B8VnoZVEMgZf59B3bbpXaTxDywWiTY27S+QjvmsRsC+KR3FxLYDgZ1T6G+OMEVjCEGKLBsDUY+uk/jopqSbntcsjZ2pn3WuYK1kZgQMdMf6dzs0PqC/IjuC2dPJvJjtt+b2r27ufo5a28PF7/EMU6x4Z4H+vabu4FSEfY8CWXaHj00QXg0IhwdYJOvTHvdm0z7lgFY9rt10fE2VnMH/aZjvBIxwnsj1f6S32ruWgdfNe/d6f77ZTfCZ0xRkJFrRymgnYx1bmP21Gx45S5Su5XKhnl1zqSaEV9qmmgSu8562i2UqSBodoIm7uxCVZEPTaZa/LZK5tMFhii+byKuzBYf+/xL2SxBpXpxX5RYAlzUv8m3IfJHxOh7O4D9H5I3gDz5uD6qpEJYeo2fbmwYPCdB2YBaClgQCnEPpq/0SBGjPq7FUqnu/RODgr41yg4rZiO+N/UZlc1mevfiBn7ktB589EP7JbkqEm8OffKJxi9pKHOUejfLnsQZXJZS5Svt9JaETvDs1cbs2uEYvvRP/SdSra/D5p7N9hWQkh17cATZtaJgcWv7XPTD9lY8bikveIUMS+j30HtwDxuBZk5AivhAVWy0FZg1eqcad+yZ62Z9RONfqNjjWYGWkiN4n3R5Il+cm+4u6Zu9nz6H3t4Hl/nTK0MVyoZoOPEv5PYl4WTFoIBcubja4afqtfpg/1+dhwdK5CnD8ipLe8Fx4+iO9HoJ2mKMGFjLgIDemvcX2ZE/UKygwH6Gx/JyMpjkF8R4RSTs/6NjWaORkBpNhhN8mJZQLfBQrnNiDDUbfej/pBWkJBN9WB1Cu34x2Tv4SSz4e3HejZVg1/Th6ST9V6R4iinn3JP0jXXmhz/GKedHBWa29Ym9jpSrjWZJTcNl+er7MIqj+ORsfD7yf2k78KB/X7gVk90+IwmxeYXp1GR7D0/KpTy2qMmPHsXsWW/E6f1IBPyE49AnuwtmnS7t16ylUvaip5C+uGOcF6V5LTFqGo79Nc68nRW/JO/4G+bVnAuXfQ3jdw5Jj/gVd3WgkpV/7xuw2U2/zgvbrj5z5V12VwKKy2b3YOWLZSA6ZuA1fGK4F9Yqk9b9mMkMGCJ/kOW9TwF9JQWlkeC136IcGBnRqVk7mVkXbE2rpaPRE9fIPkd6LAhkf1lNant4uLI61iBODiPBlxmLWXoxApVoDDlVzWPd44oJLkS615g+QDEaaOXbq6gg119T7VgqpN3zENcK9mdiuieeNnH1OKUpAXECZelVrpQX6babTq/DCCJYbZAJZouo9a1ITDdlw/ScTKHpPpaU+yHLJKYtLvB87zvCMsmMxH2IsaY2OOlXjEpXgvESfALnQC8B9EPcheSVUXb2NNejimXqqz9k5u9qFV9SN8H6/C/9tAPY/cQRvHpoFOpi0U3CTlh/+l+ejyIjWzfziUiuT69yRrnrze1OTk5t+LPrUsOr2eTXr5vLBYqZVcw0C5NhvW00t4JgmtbRBFXSzc+Ftp0xb8XVevEktXA/PyDvrwys5rWzNkzMaEOXQkfcD1OJKOHnWiz/kHhLovWxc79gh1ka4sld+4j8yahc5ECjZ+zHhvyPMGHpBcxRDTHuD0Pej1fpV4YtBiSUuC3ClOxv02NM6NdFsJkpu6QR0qig7/cS6CW89pE2kBTi3Dp833SEm5byuEgYyFj8VAq+N3nc1TCYEHZg5mmZG2xGAVzQq0Ln1LHa3fhBng/h6BH9hiSVMHJr1IVVNP8sMPx2eb7iaUEdBA22vN+4MqzXfK+tvA5a+LpR3nkSATAq/42WEzzCn8iEBmuQnroRR6jZhJwCISjsU5SOzyi7BWJF8DaLtz6NUkCNVivhCFyatENRZGRmJIzMTn+Gv21EwXRwS7k4mPn39T71WSo6mR2fFQgTprMR27SK98f70qLwrxgfbf/KsbM22LBbA9Sj9+W0e8a828LBkBRtYlahy//ysKlW3UjJdn7vl6WGMf1Gd8LITewUCY89vbqHkaCRzU8et4g2SCA/NzAwLwMNw5o8G9jSQtcNUGDv+Cqf9jr/l39ucC8xB79OolGAAHKf92uWOEzzy2xxbUnX3aGgeoSZS6AG7t6+D178xR4XS5mwBKpQMXvN5z5GXAFbgjkHlQIw+eza7i2hx1x3btJIbp2Sg21WRjX7cljJkXwqP4uPySMdiKsLXZd2Uns1XYOSiJ7s1T88emjFMeveawxDY4ePbpmRo8MTzfxwLGuJ0YQdROTySQ5aSImjBkywYLYnkVZsBb2csBp3Ap7VxRYtpRA0ZhSH3VD+GMXqw349pI+ry8+vC3O+RWlbjigrKu0X6KIL0ih3Co6506llMFKONGMF2uE2L9rAzPSbV3f9A1zRyzqzH6w9AWjc0z3/7eB5KLJQ8soRwGPK4aYFUJ21vXHtgzo+NaD5mKBmSlay9PKUeDA3gRIMoyEp/e5Dk87TAa4XiT5rUWmx+LXROk8ZFXbewaONU1WfCabdCfDxANPmiSDTrglbLvkVzFwd1S2lqov/UcTl322iXP8nGcb7zd85ivwcdudKAyS2LJkd3o+/9i931q5DJ8UFJ53Kvr4CDPDFyxD6CfbKYO5+3lv0i3cQe8U5oLdrJj0Jyle9xQS+qzrup3cjSuAyZQbi6bAGsKwHAPx6Yk08tckhBJZcLlaUqpviUEyZ9MU1QODKsun3EslDbmv/WhaWnr+YEpeLm/ZEIIzARqqLjOL2xzu1UWf8qnFJUVNJAZz+0/P7qZrsAgQg/LUaKSf1ituiIpUi6tw7xY0VNZrdMG/ifiEPItz67QIewA6/sTmVxxZVr+VLIyT82g+2DYiKvvDTP/uWhUuGRRMRvI/kVYuf21pCxHKiJACmjJej3WjEPlWgTegjdrDPVhTCkpY4t534ucn+UBQ06RxxsqvP12ei4c19iJTpJFFn9U94tMNqNol6YDGhAERdDTUfmzxDB1NkMEKQml4Ornuz3QznjcRAw/i4Ptx04adzfo+OtL2k2iWaq/Wz6isxW9W/HoxEoHGcQG5+z+XvEpeVXYa3myWd29a7HKgyijub6StbWCDEMa/COpBK9MElOxBw2SIFvPWMQ7WitiiR1O2fpDzBVTRRD7kN20iRSkqX7ixxyvmKCCupTaS1Vfu+qYKzNdgzsEpoglAyA0lJw6zMDUnqgYDhURUSFrdlSZiH0fmn8ITwMaTyjBHUN6fwIFYNSFmtXsuon+M2lefkzBr0AbeIZBtZwhudZt8sawmmN8HEzY+Ogxy8o0q+KdWdK0eleShfsJbwdMtQ9JGORm1aX8gY09SieatAB8i6zyKecsckbiav8j18/p68TLbCYBrdCuiEWIAmp6+SWhYiC0EYPxdXAuwzPylIuEL5kabWeRNC53pqPHEV/cOCr2tflRhZkj2xlAPnawjVAq/DxYNonc0MqesVkT0pXzOALJcqHj5ggOMsICyrRqXcu6A0yrUtEF4TOjeHcZe2pjwuPpbQelqLS+FBRtvu5u3SfqvrFrX/lhVRF+7oBIFQExxZwnAZuGE8swgT2uVAw3DEfvw9KlovhoG74ht9Q1vm+rKGX6zJOE+ogh/iF7JkAeiqUSa+wJdK+8p/YMhik6ObBQAvRZCaZ6N+FX1nftDod4Fairu8Dm7ijRoe4gpFqoftxYNvT4NMJSrP1ZGxPBeWQFWuyaR1M85QAWd1vHINGQSEz1d3EPMRA262Td2JT5ju5L2r98P1utfRHbvqBcJtxdjG2AUrBSPvaPSBP6GOIdQ2qcnv0jyKfNnSkhR/AsdctlLdIVK64Sf5Zc7MJDtLoPuvbyZTCew2oo86/KClqJ4DGFw7FHWKub9HdlQycNBOOSoy289DKsAC7DEucwNubyf1CxsNsnMZ41EvkyA12Y3TTdiMsq0R8u7nYyqmeQOsKJ5N53Pa5vF9jl/2THDY5QvzWzI7uGrNvQ1ytpmXshSscATcMzeHjpVvoBdoxqa63G2B6DxJ2DwQsQastsKIt9qrdobOeJIbKmPp2mXIp2k9H6J28tJsEWL+NXa+hGceWDTgxe6aBE8GeTlFlAiZWG9Ep2Vu721XbbLh3d2eJLxl8N7cvOZXbYnsCRRTB8ZUMrTGbx1HYoGDBRtr+eEibuYu8lFQG93mRikAj84FjepUMLv5d+PijZxYG7mjm0OebP42RNftClXlYTwVRU/V3WFwiFzmFaUVtXo0IrmcgXXRe0TrIoC9w+pHLjFTniPDKj9YoqCEXHDeLUaSa8CB9adi/GDp5b1rECR+KAuzOlPK3AdCTEhG2h1cEipZJ+2B/xIKNnJvfEBjVlVZ/8vVzN4J9z7uXALjGkjs0dAlXBDQq/FtkmkqL2odU5pEnLxzHbCwbExSjO3XJroYJmytftkrOxJM6SsAVn/dYQNGfv7kuvYUxNXm6IPe7nTvI9u+HQSPSDzR1VScKap4YX0ubMNP9osdBhbEiOiuBQIOk1bdsU2O05armldCXJ6NrzS+Vz2xmdkVvekP1Tq4E+qxyrO4oGUxCZIquLcngFrZFtCHXr+5UuyzBnqHhow/s1706TqPbkRKNRyh3PVRZVXYTgC6uZq50pcepAokrlj+xQy96txrwXpRu1NrePS0FNdHwY/Sq11wcmaWoiMrFSxOyebmnu9Y1kGOQDb1+FAcXzM346O7nqzl1+RvblpWjo+glf47b/XxeCNTTwu+FDX2xeZLW4Jw/nLN62sZa3VMgt1dwPWdorxT+aJXdORf57S6sEhZrO4SvUUjZolzIpUIre5AffrINjWXR7OK7FN9LUZZ+kCZczXbyKZmnRSos/e4msAWfQEQ/hQ/LeMZCb2MZS4lRjsGCelQnRC0yXH6YQ95Y75A5fMuSsudQK7BmmmCB0vDVFPRYyIrQ2+zpJhPV/FUBYoeHC5i9ckJT0kV5cjV5zLqoHHa3wbL3jKfSXW9u9ykkWZkrryrNyfoQKCvUqZFmLveTSr/EOQGebQN/bs/ZQ8hSzwrEilFq4gJW/q2WpVwLJ8MYE+b3uk/IyHUo3FnorsAivMQ6rQiIzWiRvSaXh5Dbc4/IHTpRb/NYo9piSSxSsviQpVG3/REvV33btLoF50GZLFisoEUlfO+BcQWLwZJbK/kv0BGn5UmWt81Jq9ZLCDKBmPAPnwLXk3xzlM4e6pQy8CsOTHgFvQ1jyCCSA8sP5oT/sqlagHdxjvLOH0TFhn4SdzssGUdPuAM59v8HiSxNQhqP7V8TbsEpcroYbPcF2tqq1kLTwX/vsmupDZu0M8UZSUKypFljvU3uzJtoTZ9XO028LAfY78OedmUccCGjA51/PqYIMs1y1rJ/zLRpdiuuXwOG3M6iHZuJ7VhM3/8xHEzeEaeTm+vX3ggid118ALJoF+Xqipdb3ACR32yvEhjSSSODfoY+BYBaWed3wD23tB7iobn5ngOh6UlAvphw7oIAHzDdsfKhoWyJaOAE1PWu68b+mOTpQF/xdgCjbU8tm0UtrPtSV/GG7VJQ/UEQgv0Th5+xmixiYyi6ylHRe77P4Ca03K88UpY2l93ny5+wxnaYqXnObHoVV0zbdztYCyvLaLVBTx+bqs8ywaILouSz05/RuMdqNakxAEb7hV3cv//Y5e7Ab/5EdmO3WOsvJ0o9j7SWcY+PzCm6kXWSkm/bEU8RpcXVCrduOf3dskVKGytwNrzdbRjFBPwFpkBkyw93pnCnrb2vN02pneqa1Ju6kEB27zFN4szj+ze3VfXwACUSDbaRvntuRxj3ajSLJVlUqoBl0hupDdQe8na3qSld1NSQy3Mzzdo0Iv64jgWbkf8/v45KdVVCv3BKIeQ2uJt21e1FJtqxHCAoTQYmy70P8ABB7/M4Znar5Fn/Yr3kAFD7/xS3fjaxONXiiLySRUVc78gM4YjzJQudG9rDSoS0sk+3KXorxU/MM+e0A7VPHqNOsRoh7vE+2iQ7qmCrFz722e01t9ffp4UdrLYcfNoSMXAMOhGTzyvMHfV/bEt/jj3Gz32NHZ4ZvEeR9qRH+dB6KiKo9SMRj4U8bBn9xV2qA8x5zdRh2rGrAmY4cR71mf8LDxJGulc0JlxN8AcX6RTh8Kk6Stq8rN2cd2V1jtyVvFGYymo/wpCsjfTojysHSGmaLfoboYg9hKxCpjmdjTNcJAm1kFNzPxRcPEvMwdTwQrkhOb9toW6c55gohluZ8aSjweTK0RwY+t2Ya4bc9HHpnFaLvsyRFm2CV270JW7w/aPp+ZD9tZXH/B5kPHPuBu66lxGMC+2c//4jzU5JKwcLkLagf0Nvs8SvCQNBaTxb2v0jXMwY2ghv7XGTHrahoxQRb9AbV8Wdp/yQDUaBCH+v5ktj4sdY/+4N8QFR2dmv3rwv69SSk3qqNYpotEpx+pNCQ7t/c0XF56CF2qp01HYFn8QxI7Uqbc0SZRiOlVY7NGm8vn/w9CVDFqtCOLmZJzgJ8wNO4azr+faheOh0narKAl5qVp7t2+/1QbiBPXk6lr04Mb4fCuZ4ul1f3dR33gyoLKYQmQDd0SllNYniKie6EnKsDsM6bfNEPkCSAZyHaqMjFVUP58FzP9CsF+IIQ+uQUXdzIX7qYlYffJKDb28WLg0TCmyLFvYQmdIa9f4fD1+6TRb+8nTxGBE9Rsaoc/Fbc6L/Jj4l14zkkLFU+XeEvlboyD5TDY2ODqf5xgr9sR5e4rbI5IvY3elG7QH65VQN19n9Hq6F3ZpQjEIsltMSyQ/weDZYaceKMWN6h62nbwiihIFxIksfDAlJdGMMIe51fniYzcDdhKvZG73l3O75SR90fKt/mDm4CfLfd06pX6tbB02m4hldLfR39RVXGnaAXPUg22nPstKAlJXMqPXPGaMKb/2G3kr7EDPVSf4mI65TDg1O2raCUW3E4DlRIlTgtQ/EpzOB0Kf+NvGZu0x1dhT9irFYf0OD53tGu+QqtAnn9GkvajcS92sDRQyadVxOoSeXNSoTLZqDYW3eYnyeNwEhVNpnXl+4+bZYEMe8rdTjILn2CKbYYe+qrdWNumlCBHbq+RWNS3BQLE1b7sGFPZ0Psn3plzJ7P0pgk1OJ6JI6/KZj1hOmYOGdeZBlomPYKszVl4pWWwK4IgAY36AFAKQEOGDM/VwGPqCH++6kUkDCn1ZCWV3htOhDZ52ANZWpjNpuki9HCv9FfPd6P6Qsx16KiEFE+GY4jElGZOcd6ThehVumTHPicloxdex2xV5DoAGW0/ac3sqQBjwKhQMqpheIij/WAIcotl90dCa1zOmHkknXDBrk+KAIiNtnkipQ8/gfK5sJgZpjmQTf5zeql+PUEawyeIoLvbOSvvcqcm46hkiHdOXENAnm2R7JjL8L6csnOfFL4NcVmXhld9lMQZe6tik28Q9Stx002BFQZG4nuE5tV66jNve3msOZ/igqDpoLjU374Drx56egWZtK3QlYe0ly86KAGVcuy7UgOVr8yV2wEb9z43BUPsCb94reIGQee3nrRGmBi792TQwXLJofwlWwlg4lib5kweLCHlqtCcbnMp30acxnuWBF+xgMFZcgkRBPqb7jTh5jBPmCvlTAjqFsSVOqo5jodZv5JN63e7doLjzFydl6afGGRR/VqYILfNQXIRNz034y7bLinL6Nk4Pxc3MA6864VARtnI2m3OP7QMEy8RXkHvs/RG4nYMoc9fZxfETpp8RTyQQdGLznjN5yNbpsynAJU07g/CMLRKzWd6oCFJ1HaNQwShXsffM61gLCX2Z3nQTvD9K3+qREqRaUCcXXqD9ygOWyOL410648UHWkA94zuGjDWiFbGpcVC7CSuOIYorfyJwhygmJCCemFCcXNUaAraXhYeQShSQEDVxWBkK3z3oXP7TkeaXlhAjgc1MQUFVsrTNZUYO+MLLlkt4qZRyQM2RKfcobrYfb/cvZwrEC1GiatjrfMYVRZ+qXtuuESYvCIEVcwP9LoSors+NcAukEZPsulyxcoS9epe2+QBS+xlWIQlueBNnGIogWwfOFkM0rXW2ibG9nwleiqrW77IAZOPJkb9BCww7n+ZnVgIT1Ak4Q+gC4A7tNxwjxi6KPy8Y1VkxIzfFkuZEBtazvH4K9K+6LQxRK3eGWF9IJCI2vQmwBzKCgX7ysCotgaVi68ClDGgS2xTBHv89iJM9oIeMHWEmNzBxI1rPWXH0SBKRTYPZXo6bBY7KccPjeTmt+silcT+Piii97LChsAU19nbuVORGkTTmKb/M58GCWp93dDrejgNxJuffjbfSuc9SyLpaLI9YGljowcKHEzp0Qlwo4XnNgJV9RRzE7oCg4l9kCmz2+0WeGqSC3VGL6y5BASViu739wrK5VF4RQ0KTZNu+MBh8xdAuTKcofjq2WeVz7vYtHXrbXYm/ggiJvJcpu+ylebe93RR56Ir9lEYYIJ0xSa3zCZzd+CZfDGt8ZE0d79bB9R+RZDFL6fBfX2ueGzUma6lnwaroydM37gyqqNMpdCQPZ5tSqYUwH7b8E1/Abnhcvn91FRRYZTLlij0UmYouAx+2i6PWguVJs/ImP55ZKmr3GB6IL8D0IrFvy868jn7sQ7FqwzPhDCqfcIPy3z9IXB8eRpC1ma3SmELrukGnUWwnZ1r0fJ9LrEGtq2+Ly2yAcN9Ayo4B+UL1RF7b1V6h/54E6wHIdl9lijXrLDnOjoMlu/lC2gHyzUtT7y14HmFxgDHR3lF3FqLl8BF0Jk9Lfnjz80/Qfjtga1Dz+UHrpwjJEdr1AjWjQDMl3YMMzMAZlX4jnNAQx/lP2//GOPtVc3LbaXugZ7mVxKDrGP5PdqjHlpFeYCKvZaX2gyddJaH+426MG46eCzGtGW2o6Vjq6ANmAHFPez/HdPMwXE+gn2/2BJljj3+Ap0UOi28izBZRcQH2vEr9JfNXGpTu+WFkHdmLaM9QM0TuSXWIMPv6f2qtj8TFrMOE2FmHFUa9BOx5ZFPO6MLnQGg0QEOj0H/S8wZM1/GqHtmzCcGrt9q/Isw/6MxDFkq/YfAOSctHm613JJZXOW1gQ/0unKDTh+HocW58kjbrKwrBTy6zWj9gr4vo4UTrUC2pGYnttxxAbUrpSebn0wM9GmKsKKW7J5LzvF5B+n5Kefe15z4SkzFtjtRj9S2Vv/1fYBl5FzmW0sPaQibXgb2PSoZOyEgumNUb064Mw1+lQKrBe/4l5n4NX/9pdIcxeH1uEcF6se7WscFziWgC+aSkIrWAruPXFcw8wxqL7Uullgam3KgYBUYwV1b94Ja+QebuiPvKAIcrsu5phGRiVdtvcnscCTuvodbdsiTe3gV6FAW0AMXI04DRiltEGPia/1XCH8LPUOjX3kiP1fTEXdR9D5zgEhhojstztAlLYflLfYbAKIL0emgnAeEe0Xsu/HGsrVBELG1WOH96UDvfhRUr0MMZQW8tcwo99a3ZpW5f51zayfqsjk7hVE2IGI3dTdKnDn326jIS4nNaRehidE2W79nAYbXrz3qBNRjS3Se+JAZDeuIloczP1OyX/Jt7xqR3Y+4VDhQ92gDR3PqlbdFcuOzg3c7/4IwZtDYqnw7/aK0RyK09XhF7cAotAOeEP7qXpivT/Ws61LFAOUlpLkC3TXKmuOuUB8XkV5M7aXkoI9f5ma9h7vuWFC+g/1A6tqlT8zbS+2nyYKkLnZNwbJW6w8ILWNACgWjVrPAsl7361ZxgJstJO8zgs/MNbsTWLwR9zQ8mnGJTfWX1XoDLNv0rS7W58zk9JB7ORqTEF6vzRLAHwT21j4fBO5R9KNctoI6zu66b7QkWBBG6+aP+1cZxyHjqlAn+jGPh/z2xZ/u4y1SJUvQu48bTlVoyD8UbeEUW175QVMsY4Qx8maAbAonUn+02np5EsjifToyKyGEYB8Nfnegwzw5wqnpRhKCypvhREYyRp+wCRgnFyRt3DMPD7TfnkhoM5b5JkmtDQedNw5o/VhsVB1JklRzkyii8gw4WBiiRqH7KdXIK3bclVEwwR23EzHHq+QyXcwYev2g34JPWDDxtJ5qiRllc377yPVaBU1/QaQttV9AyA7t53By9hUKEpG3QeXBMOkxDxzqpgZ7cK/i83tZsm3bFtPGAFmw5VKoTi8rbDlItSkQATNKjXjnMJtCS6FYAfRxDUkyJnAF8O+Mn0/5UhoINJTlyPv2QRah01xAIEklHuFFMEDxs/myfFo94TwOsVToNwLAasf3uzxurJTfYVS2yBtWy92snnKDv7oujGYUlIepuKBRMX3RdKNkgC9wdqlFewLYFP9djhJrjNGrgbK7LZvMYXEQumXMesNq823ydnTZuLPzVJmece3oAIjt8CAN4ofaj0JvyxTJWG82w2+XcKW+rsX7dQjF71yOyvIKb8emuFUXpIHUsiucPS5zlXNygpcsgF+8lI9PaGOo1s4yAsnmaQs2bHxZN1qBHGZCatRsd1UcmFQGRRQbNLirDlHdgYxl0T0ORccAmWorlHxF7E6oR5ueQ3jncuvNBSnjZZCKJQuNnAnWegSuov5vL6YbwBI38bfJZwGagP9J4bZ6gFhqW6Sy5u4vaiJ9Qwy1PFwhHX0DDLX5nlVuqIhKxNozXpgVnXbtYtJFunUxXh+pUiQ2mmx9mnO6G7/E2qzGgH8f/X+hpnvr0Uw/cS3jTHDXM9f3a6qwCNyUE+Ltk0Ocmjnfl386MWnF3pj2hh2o4pqXeLL39PN1/84GBdJ73aRFiaVhQp0H1cq16FU5terWCqmFzkaTcDZfd0WftwzrdkQPt43QQDqPd5GvEdfFhdtuf3xX/3ZqtJOwIy2P6Urv6bqv9GD886BYDjVeDkz/d0BjR78dR/O2IVVGfKrWlx1N1BjJNuksexE2GDLRGsB12szv2nmy7tHRtmt6BkAAJmYhYUxMQmAMUqOepiXnA+Lsz0k42nlr+BufK9E5OF0IcJN11Eg0Ju935bK3DKfJnbO5Xsk/F7yKoloYHdzQJVNbnkviboqfxD14q/7YdUIyCKHJUizs6QBf+2Hdw9siiltvOmbItkUp356O/qn+SyJfaI7VMBXhyCj43AMPwT3sNa6YWbRay0Uvn4wRdsPz6qLAUCmxcFQvmctlP74CM6Ee0wic9oSqD1bfYme6nHWPsqgNuqM7rKSiynSgCOxW5HAlioxPjrtBUVpA7H5GJ55W4Y55GVkXVhmvtYZgyKeRkDKQXyGs0pFqkKFvcZIDUIRehKkAbozaISqv23FQHGRBDqHVycc5pnaTBp4cTQY6YOZuVcRhioCJ7CsLTQ7RXUdX3a2tG/uvAPsqAH3UwTBvcW4CCR1Tu6kLnq4Ma/S085WlpI526nFz/ZdTJRVwKN+XgM7PGAVwbrIUGyRZs6SHSZCZYjGa++8kCPMxfnz8GRBaf7d0AkJEolwAs6fRjweaCpwToCjA+iDa6xUKQGYhwBXuCpc+DQJci3gbZob1eFatkLDdRLdZqPDwiNVYLieQRGElHuFwENwyfr6O2TQuyToIYWFuHSitZil0Hd/iqQXzE1emx1eSzLba2Z5BBBXJe+p61b77eKYeSWxpAHfL/qDxnv+GZGMuIhbegwwZ65GiyAcpQvIC4m3DtdlGlunE/Y1/boyGXDzZwzIvNs6/eBELB5bCtll1cj36MxxSbunbQY7oktSHVyrRYk6p0iX9kyIjvMlmX2T51l4sRXQYjbGJmLyxP4b/g2R5QGyiozwfBJswOMqDB+xiwO0VHYJohHK8gAI2lCApPmuaEdbC58b8r/RDD+Gm9UBO73lTHTphPe26yXTyXElmm0dqxAVS3jv+PFU5RLBMGyNAILrhu+0BTOQbHxQ0WdSOj4UyrfY7hrRtl4bsS0fvoL2kTV2yLj2BMYrm0XoIfWDvuJskC4JoC4HOgZlmQJMjw1CuK/vOf+Q+AimyNEKUp/2vuAxYJi8ipFpGaTbBm34rh8fMqdAK60KPQZ3ZBcl6STLDrcC906CCH5hzEDALRd1hAbJ+yAE/DcOMfQEoesFJfn/HFVyb7xX2JVQt+4BaNAvdT/vMwH0oFDJILzggQjUSCU550hvkdeMPxCnQ73+0DQDU/2EFFWiK7hGVRYQQRJiPf/7qTgb7Yo4AKC22iljBzQv/K62OldHT1TBSFU8mgloZJYaa8dxC6aIpYteHQkfaStf6+XBXdUeVs1vK8VBImAXaU5OW4z0lZxxBNIuq9CDE1aY5DK8dtlMlnN/OlUEa0e69L9h94v/AMmKKKKFuC92TXejoljJ3Laxep0PrDu8Z4wArw8yo0LSUpVLvDpkQ2DZFXJ1MS8lD2k3hNcL5NRXQW2MBA+ACdAyTZTI8CH65Q/YcWO/QGomUIzD1dfxNKJxPgRyp2phFXohTbiTk5yNjHd1TWY4uLmSVWg9T1edRFx4Q4ZM+SAq3yP8RTfETMLXYlrvjO0brXQuOxKSBEcYcC4aOrkt5G8DHG9E1PKNn6qTqoAHJz2U/WaD7OkQAkQBLt4qTVVGRQ77CSb8J+oY8w9QxQLLCsF+ntcPgn2Z+nkmVH+tl2YfkASjeqXrmwyJ9JKrjzwXQ0oOdnI9aeQsTbULOdczmvn07Ea5gnFKtCLg0XALfz4jLIYgvDzY0wg8/iUo3BoDgkg8lefm3fDEIJu1lCy4kMyttIG5HL3NsXBm/Beh6gTy6jmpd512Jp7XVQIjGEkXDOaYwny6JOtVDPrmauEKwwC4RTnIIaf9ji5t9Jx1KvXzMHn/iZjjXZfi2GOdZBFfv44yxErkB+EGiKJcyRZtYzdDXTCgY36HhawnrPP0+pw7+1ZNDtcI4GTeaDvJMyHADGuUIFFV6TX/bdFZP1V41Ra6lKJ3+5TUoJG2de7T9NY9pNJsorP8xsd7Lzy4XGVT8NlHgsAHpywxqvSLbckpAPBANXF/dyijqNKH7zNP2U/6rWXd6B5JBf5yVL1AlkFA9J0H1vRnC2e+Q23hLfSgKTcaVGRnDTr2sXrfFHI0uZvAlurga4wwTGs8eG8BKtJ1ydocsa3VltW9LJ7Cv62CUkE1wskFdroLE6eoaE11pwqGs4PaD2b9bWg5jhqLAoV1CLk0hdP64F3SVJM20mRaIw7zq92bn1tkD9QmZFEHYx8iZhRuldYoPIGjdf9OYxie7vQMUDQp1g+nvx4qyh26KSixPhnqzLBGc9CDi+4l09FNC+BHS+IaDVl9m1vCuQg8Kb1gxxHDaZnTIaL0QOjfr1gnEAa44MGyMUrdoQ2r1ThfOxRSmRUg97o7BXaplFyosz+9JqE+f//yTo4F03FJeV0K6T4ByzZC81LM8ipiUWphtQGfndOEborfqVYhpwiQmqRNUSda6lvXMdzS8LqpDVVIpbMofDM5kAB+o89V6p1mgWC4c4Zr0EM135BmKLWuCa0UOurcNyDDpF9t64gtuLGVr7F0oV6OGrFi1oAbTZ/T9HufljPQ/kKXdkp/xY2lAMju3txqfYHMAft9yczlLv3E4zoQhon1obtchh4e87m0R7SD4LPsriCLjymDvUNL+kx98dBS4P2Gl59BdpjuNtEj1cN2m2hp8yWycePA/1/ZUo2myno7udHwNhck0+wyoDxM01M+gORCcbxiCzmKWXiLLK8Vk2WtxL5hOI45rNK2BofYqRipE/JExtVvK62tAyDeUylg2RhaKcfHrpf/skBDPGaCFVi4Yp2sX2/4N/h5O77yvOLJAhkWnAm9OCQj3zD15wIEUSZuwShpHXiXs8BIi9SgbVosGu3l9DBj5l2rsa6ykzCT2aX+UU+sscVCPDyUkabPyBYC/sDPmCC0IMhQ8me9xzJRYYo0wa9pLY84UDgbDn7kkG4WKZ7qef3reVYV+vQsrQ275qzMZEaCdFMSvcO4OZ53Q+sc77iCL5m8ZMePa3la1U74jvRK95m24STIyCejz+fEOE4LRnpFiSq9Ne+WB6iXEMa87HGnNfh4oQBs6og7S7uZitsghRtYIDzKeV0e6F9prYaDA1X3bj89/0E7YB+gabwjrMBEBp1Tzksv77tqP9fK5Q0Z0npugxuSqs0WkK2xk9D4HNYYkr3u9YyCMh0X5YeKq+iYyD4X5eIBwDSyoQWk5c+fWoVnhUYJlORRldIkC+jA3MCKam6QeNNO00iFdURXhqc0192f4QAKPjmNO5kF6mvx9+AbCt6sVxLGF4KY/6BFurB3xnplU03TCxWPCAkQsMo2qbU+/fyS4ypfp8whpbu1v19t1KwKK+LE9VLH/2IPtXFScroZom2Z2F7u0I2YgW/bc8Wkpaw7ZM14KfY8sllltzdXS884+1oCu3tZiHczDZqhdiLEM3Cym+T3pNt4mUOU1GhwVqNI2tywDmEHYeXsTCPKIgDRXiN3OCISnqRoCFU0LJPXuV7cz11H3XP/7f2AAAAAAAAA",
];
