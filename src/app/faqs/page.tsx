import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  FlaskConical,
  PackageCheck,
  FileCheck2,
  MessageCircle,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about EVEXIA research compounds, orders, shipping, and laboratory documentation.",
};

const groups = [
  {
    id: "research",
    title: "Research Compounds",
    icon: FlaskConical,
    items: [
      {
        question: "What are research peptides used for?",
        answer:
          "Researchers study peptides, short chains of amino acids, in laboratory and analytical settings. EVEXIA supplies these compounds for laboratory research only.",
      },
      {
        question: "Are your compounds suitable for personal use?",
        answer:
          "No. EVEXIA products are intended strictly for laboratory research and are not suitable for human or animal consumption.",
      },
      {
        question: "How should I store my compounds?",
        answer:
          "Storage conditions depend on the individual compound. Consult the relevant product documentation and follow established laboratory handling procedures.",
      },
      {
        question: "Do you offer administration guidance?",
        answer:
          "We do not provide dosing or administration instructions. Our products and support are strictly limited to laboratory research applications.",
      },
    ],
  },
  {
    id: "orders",
    title: "Orders & Delivery",
    icon: PackageCheck,
    items: [
      {
        question: "Are quantity discounts available?",
        answer:
          "Any available quantity discounts and promotional pricing are displayed directly on the relevant product page.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "Shipping costs and available delivery services are calculated at checkout based on your order and destination.",
      },
      {
        question: "Can I update my cart before checkout?",
        answer:
          "Yes. You can change product quantities or remove items from your cart before completing your purchase.",
      },
      {
        question: "How can I track or get help with my order?",
        answer:
          "Use the carrier tracking details in your shipping confirmation. If you need help, send our team your order number.",
      },
    ],
  },
  {
    id: "documentation",
    title: "Testing & Certificates",
    icon: FileCheck2,
    items: [
      {
        question: "Where can I access laboratory reports?",
        answer:
          "Our COA library currently shows sample reports. For documentation specific to your vial, send us the product name and batch number.",
      },
      {
        question: "What does a Certificate of Analysis contain?",
        answer:
          "A COA may include batch identification, analytical methods, purity measurements, and other relevant laboratory findings.",
      },
      {
        question: "Can I request a specific batch report?",
        answer:
          "Yes. Include the product name and batch number from your vial label. Our team can check which reports are available for that batch.",
      },
    ],
  },
];

const topicNames = ["Research", "Orders", "Lab reports"];

function FAQItem({
  question,
  answer,
  action,
}: {
  question: string;
  answer: string;
  action?: { href: string; label: string };
}) {
  return (
    <details className="group/faq rounded-[20px] border border-black/[0.08] bg-white transition-[box-shadow,border-color] duration-300 open:border-black/20 open:shadow-[0_8px_26px_rgba(0,0,0,0.045)] hover:border-black/20">
      <summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 rounded-[19px] py-3.5 pr-3.5 pl-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-[78px] sm:pr-5 sm:pl-7 [&::-webkit-details-marker]:hidden">
        <span className="font-heading text-[14px] leading-snug font-medium tracking-[-0.015em] text-primary sm:text-[17px]">
          {question}
        </span>
        <span
          aria-hidden="true"
          className="relative grid size-9 shrink-0 place-items-center rounded-full border border-black/[0.07] bg-[#f5f5f5] text-primary transition-colors group-open/faq:bg-primary group-open/faq:text-white group-hover/faq:border-black/25 sm:size-10"
        >
          <Plus
            size={18}
            strokeWidth={1.6}
            className="transition-transform duration-300 group-open/faq:rotate-45 motion-reduce:transition-none"
          />
        </span>
      </summary>
      <div className="px-5 pb-6 sm:pr-20 sm:pl-7">
        <p className="max-w-[65ch] font-sans text-sm leading-[1.8] text-[#555] sm:text-[15px]">
          {answer}
        </p>
        {action && (
          <Link
            href={action.href}
            className="mt-4 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            {action.label}
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        )}
      </div>
    </details>
  );
}

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-white text-primary">
      <PageHero
        breadcrumb="FAQs"
        title="Common"
        highlight="Questions"
        description="Find answers about research peptides, shipping, and lab reports."
      />

      <div className="bg-linear-to-b from-[#f6f6f6] via-white to-white px-4 pb-14 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mx-auto max-w-[1140px]">
          {/* Topic shortcuts */}
          <nav
            aria-label="FAQ topics"
            className="relative z-10 mx-auto grid max-w-[980px] -translate-y-5 grid-cols-3 gap-2 sm:-translate-y-7 sm:gap-4"
          >
            {groups.map(({ id, icon: Icon, items }, index) => (
              <a
                key={id}
                href={`#${id}`}
                className="group flex min-w-0 flex-col items-center justify-center gap-2 rounded-[18px] border border-black/[0.075] bg-white px-1 py-4 text-center shadow-[0_6px_24px_rgba(0,0,0,0.045)] transition-[transform,box-shadow] duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-safe:hover:-translate-y-1 sm:flex-row sm:justify-start sm:gap-3 sm:rounded-[24px] sm:p-4 sm:text-left lg:p-5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-black/[0.06] bg-linear-to-br from-white via-[#f6f6f6] to-[#ddd] shadow-sm group-hover:from-[#393939] group-hover:via-primary group-hover:to-black group-hover:text-white lg:size-12">
                  <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-[11px] font-semibold tracking-tight sm:text-sm lg:text-base">
                    {topicNames[index]}
                  </span>
                  <span className="mt-0.5 block text-[10px] text-muted sm:text-xs">
                    {items.length} questions
                  </span>
                </span>
                <ArrowDownRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="ml-auto hidden size-5 text-muted transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5 lg:block"
                />
              </a>
            ))}
          </nav>

          {/* All topics stay visible and searchable with the browser's Find command. */}
          <div className="divide-y divide-black/[0.08]">
            {groups.map(({ id, title, items }, index) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`faq-${id}`}
                className="grid scroll-mt-[calc(var(--header-offset,100px)+16px)] items-start gap-5 py-8 first:pt-4 sm:py-11 lg:grid-cols-[0.8fr_2fr] lg:gap-12 lg:py-14 lg:first:pt-8"
              >
                <header className="lg:sticky lg:top-[calc(var(--header-offset,100px)+24px)]">
                  <div
                    aria-hidden="true"
                    className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest text-muted"
                  >
                    {String(index + 1).padStart(2, "0")}
                    <span className="h-px w-12 bg-linear-to-r from-black/25 to-transparent" />
                  </div>
                  <h2
                    id={`faq-${id}`}
                    className="font-heading text-[clamp(1.375rem,2.5vw,2rem)] leading-[1.16] font-medium tracking-[-0.035em] text-balance normal-case"
                  >
                    {title}
                  </h2>
                </header>
                <div className="min-w-0 space-y-3">
                  {items.map((item, i) => (
                    <FAQItem
                      key={item.question}
                      {...item}
                      action={
                        id === "documentation" && i === 0
                          ? { href: "/coa", label: "Browse sample reports" }
                          : (id === "documentation" || id === "orders") &&
                              i === items.length - 1
                            ? { href: "/contact", label: "Contact EVEXIA" }
                            : undefined
                      }
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contact panel */}
          <aside
            aria-labelledby="faq-support"
            className="relative isolate mt-4 flex flex-col items-start gap-6 overflow-hidden rounded-[26px] bg-linear-to-br from-[#303030] via-[#1b1b1b] to-[#111] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:rounded-[32px] sm:p-10 lg:px-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-12 -z-10 size-52 opacity-25 sm:top-auto sm:right-[17%] sm:-bottom-28 sm:size-72"
            >
              <Image
                src="/assets-v/crystal.png"
                alt=""
                fill
                sizes="288px"
                className="object-contain"
              />
            </div>
            <div>
              <div className="mb-4 flex items-center gap-2 font-heading text-[10px] font-medium tracking-[0.16em] text-white/75 uppercase">
                <MessageCircle aria-hidden="true" size={16} strokeWidth={1.5} />
                EVEXIA support
              </div>
              <h2
                id="faq-support"
                className="font-heading text-2xl font-medium tracking-[-0.035em] text-white normal-case sm:text-3xl"
              >
                Still have questions?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">
                For help with a specific order or vial, include your order or
                batch number.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex min-h-12 shrink-0 items-center gap-4 rounded-full bg-white py-1.5 pr-1.5 pl-5 font-heading text-xs font-semibold tracking-wide text-primary uppercase transition-colors hover:bg-[#e6e6e6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Contact us
              <span className="grid size-9 place-items-center rounded-full bg-primary text-white">
                <ArrowUpRight
                  aria-hidden="true"
                  size={18}
                  strokeWidth={1.6}
                  className="transition-transform motion-safe:group-hover:rotate-45"
                />
              </span>
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
