"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  PackageSearch,
  Send,
} from "lucide-react";
import PageHero from "@/components/PageHero";

const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";
const location = process.env.NEXT_PUBLIC_CONTACT_LOCATION?.trim() || "";
const whatsapp = (process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "").replace(
  /\D/g,
  ""
);

const topics = [
  {
    text: "Products",
    subject: "Product Information",
    hint: "Which product and strength are you asking about?",
  },
  {
    text: "Orders",
    subject: "Order Assistance",
    hint: "Include your order number and tell us what happened.",
  },
  {
    text: "Lab reports",
    subject: "Certificate & Lab Reports",
    hint: "Include the product name and the batch number on your vial.",
  },
  {
    text: "Partnerships",
    subject: "Partnership Inquiry",
    hint: "Tell us about your organization and how you’d like to work together.",
  },
  {
    text: "Other",
    subject: "General Questions",
    hint: "What would you like to know?",
  },
];

const shortcuts = [
  {
    href: "/track-order",
    title: "Track an order",
    detail: "View the shipment tracker",
    icon: PackageSearch,
  },
  {
    href: "/coa",
    title: "Lab reports",
    detail: "Browse the certificate library",
    icon: FileText,
  },
  ...(whatsapp
    ? [
        {
          href: `https://wa.me/${whatsapp}`,
          title: "WhatsApp",
          detail: "Start a conversation",
          icon: MessageCircle,
        },
      ]
    : []),
];

const field =
  "mt-2 block w-full min-w-0 rounded-2xl border border-black/10 bg-[#f8f8f8] px-4 font-sans text-base font-normal text-primary outline-none transition-colors placeholder:text-[#777] hover:border-black/20 focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-black/[0.04] sm:text-[15px]";
const label =
  "block min-w-0 font-heading text-[13px] font-semibold text-primary";

function ContactPanel() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle"
  );
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    timer.current = window.setTimeout(() => setCopyState("idle"), 3500);
  }

  return (
    <aside
      aria-label="Contact and support"
      className="min-w-0 space-y-4 lg:col-start-1 lg:row-start-1 lg:space-y-5"
    >
      <section
        aria-labelledby="direct-email"
        className="relative isolate flex min-h-[244px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#171717] p-6 text-white sm:rounded-[32px] sm:p-8 lg:min-h-[282px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_95%_0%,#555_0%,transparent_68%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-14 -right-10 -z-10 size-48 opacity-90 sm:size-56"
        >
          <Image
            src="/assets-v/crystal.png"
            alt=""
            fill
            sizes="224px"
            className="rotate-45 object-contain"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute top-16 right-[38%] -z-10 size-8 opacity-80"
        >
          <Image
            src="/assets-v/crystal.png"
            alt=""
            fill
            sizes="32px"
            className="object-contain"
          />
        </div>
        <div className="flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10">
          <Mail size={22} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className="mt-16">
          <h2
            id="direct-email"
            className="font-heading text-[11px] font-medium tracking-[0.17em] text-white/75 uppercase"
          >
            Email EVEXIA
          </h2>
          {contactEmail ? (
            <>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${contactEmail}`}
                  className="min-w-0 select-text font-heading text-[clamp(1.05rem,1.7vw,1.4rem)] leading-snug font-medium tracking-[-0.025em] text-white underline-offset-4 [overflow-wrap:anywhere] hover:underline"
                >
                  {contactEmail}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  {copyState === "copied" ? (
                    <Check size={18} />
                  ) : (
                    <Copy size={17} strokeWidth={1.6} />
                  )}
                </button>
              </div>
              <p role="status" className="mt-1 min-h-4 text-xs text-white/75">
                {copyState === "copied"
                  ? "Email address copied."
                  : copyState === "failed"
                    ? "Select the address above to copy it manually."
                    : ""}
              </p>
            </>
          ) : (
            <p className="mt-3 text-sm text-white/80">
              Email support is currently unavailable.
            </p>
          )}
        </div>
      </section>

      <nav
        aria-label="Support shortcuts"
        className="rounded-[26px] border border-black/[0.08] bg-white px-5 shadow-[0_6px_30px_rgba(0,0,0,0.03)] sm:rounded-[32px] sm:px-7"
      >
        {shortcuts.map(({ title, detail, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            {...(href.startsWith("https:")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="group flex items-center gap-3.5 border-b border-black/[0.075] py-5 focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-linear-to-br from-white to-[#e9e9e9]">
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-heading text-sm font-semibold tracking-tight sm:text-[15px]">
                {title}
              </span>
              <span className="mt-1 block text-[13px] text-muted">
                {detail}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              size={19}
              strokeWidth={1.5}
              className="shrink-0 transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        ))}
        <div className="flex items-start gap-2 py-5 text-[13px] text-muted">
          <MapPin
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          <span className="[overflow-wrap:anywhere]">
            {location || "Shipping across the United States"}
          </span>
        </div>
      </nav>
    </aside>
  );
}

export default function ContactPage() {
  const [topic, setTopic] = useState(topics[0]);
  const [draft, setDraft] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!contactEmail) return;

    const data = new FormData(event.currentTarget);
    const subject = `[EVEXIA] ${topic.subject}`;
    const body = [
      `Name: ${String(data.get("name") ?? "")}`,
      `Email: ${String(data.get("email") ?? "")}`,
      `Subject: ${topic.subject}`,
      "",
      "Message:",
      String(data.get("message")),
    ].join("\r\n");

    setDraft(true);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <main className="min-h-screen bg-white font-sans text-primary">
      <PageHero
        title="Get in"
        highlight="Touch"
        breadcrumb="Contact"
        description="Ask about a product, an order, or a batch report."
      />

      <div className="relative bg-linear-to-b from-[#f5f5f5] to-white px-4 pb-12 sm:px-6 lg:px-8">
        <div className="relative z-10 mx-auto grid max-w-[1152px] items-start gap-5 -translate-y-4 sm:-translate-y-6 lg:grid-cols-[minmax(0,0.83fr)_minmax(0,1.25fr)] lg:gap-7 lg:-translate-y-8">
          <section
            aria-labelledby="contact-form-heading"
            className="min-w-0 rounded-[26px] border border-black/[0.08] bg-white px-5 py-7 shadow-[0_12px_45px_rgba(0,0,0,0.055)] sm:rounded-[32px] sm:p-9 lg:col-start-2 lg:row-start-1 xl:p-11"
          >
            <h2
              id="contact-form-heading"
              className="font-heading text-[clamp(1.55rem,2.6vw,2.1rem)] leading-tight font-medium tracking-[-0.035em] normal-case"
            >
              How can we help?
            </h2>
            <form
              onSubmit={submit}
              onChange={() => setDraft(false)}
              className="mt-6 space-y-6"
            >
              <fieldset className="min-w-0">
                <legend className="sr-only">Choose a subject</legend>
                <div className="flex flex-wrap gap-2">
                  {topics.map((option) => (
                    <label
                      key={option.subject}
                      className="relative cursor-pointer"
                    >
                      <input
                        className="peer sr-only"
                        type="radio"
                        name="subject"
                        value={option.subject}
                        checked={topic.subject === option.subject}
                        onChange={() => setTopic(option)}
                      />
                      <span className="inline-flex min-h-10 items-center rounded-full border border-black/10 bg-[#fafafa] px-3.5 font-heading text-xs font-medium text-primary transition-colors hover:border-primary/40 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                        {option.text}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <label className={label}>
                  Full name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    className={field + " h-[52px]"}
                  />
                </label>
                <label className={label}>
                  Email address
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className={field + " h-[52px]"}
                  />
                </label>
              </div>

              <div>
                <label htmlFor="contact-message" className={label}>
                  Message
                </label>
                <p
                  id="contact-hint"
                  className="mt-1.5 text-[13px] leading-relaxed text-muted"
                >
                  {topic.hint}
                </p>
                <textarea
                  id="contact-message"
                  name="message"
                  aria-describedby="contact-hint"
                  rows={5}
                  required
                  minLength={10}
                  placeholder="Write your message here…"
                  className={field + " min-h-36 resize-y py-4 leading-relaxed"}
                />
              </div>

              <div>
                <button
                  type="submit"
                  disabled={!contactEmail}
                  aria-describedby="draft-note"
                  className="btn-primary group h-[54px]! w-full gap-3! disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Open email draft
                  <Send
                    aria-hidden="true"
                    size={17}
                    strokeWidth={1.7}
                    className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </button>
                <p
                  id="draft-note"
                  role="status"
                  className="mt-3 text-center text-xs leading-relaxed text-muted [overflow-wrap:anywhere]"
                >
                  {!contactEmail
                    ? "Email support is currently unavailable. See the other support options below or alongside this form."
                    : draft
                      ? `Send the draft in your email app. If it didn’t open, email ${contactEmail} directly.`
                      : "Review and send your message in your email app."}
                </p>
              </div>
            </form>
          </section>
          <ContactPanel />
        </div>
      </div>
    </main>
  );
}
