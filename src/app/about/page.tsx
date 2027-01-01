import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  FileCheck2,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Target,
  ScanLine,
  Hash,
} from "lucide-react";

const silver =
  "linear-gradient(180deg,#fff 0%,#fafafa 15%,#f4f4f4 50%,#fafafa 85%,#fff 100%)";

const purpose = [
  {
    title: "Our Mission",
    icon: Target,
    text: "Provide researchers with high-quality peptides, clear product information, and accessible laboratory documentation.",
  },
  {
    title: "Our Vision",
    icon: Microscope,
    text: "Build a research community where quality, transparency, and scientific integrity guide every discovery.",
  },
];

const values = [
  {
    icon: FlaskConical,
    title: "Laboratory focus",
    text: "Our compounds are intended exclusively for laboratory research and scientific investigation.",
  },
  {
    icon: FileCheck2,
    title: "Clear documentation",
    text: "Product details and available lab reports help you compare what’s on the label with what was tested.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible use",
    text: "We keep research-use restrictions visible. Our products are not for human or animal consumption.",
  },
];

function Crystal({ className, sizes }: { className: string; sizes: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-square select-none ${className}`}
    >
      <Image
        src="/assets-v/crystal.png"
        alt=""
        fill
        sizes={sizes}
        className="object-contain"
      />
    </span>
  );
}

function AboutBanner() {
  return (
    <header className="mx-auto max-w-7xl px-3 pt-[max(108px,calc(var(--header-offset,84px)+24px))] lg:pt-[max(136px,calc(var(--header-offset,96px)+36px))] sm:px-6 lg:px-8">
      <div className="relative isolate overflow-hidden rounded-[24px] border border-black/[0.07] bg-[#f3f3f3] sm:rounded-[32px]">
        <Image
          src="/assets-v/about-banner.png"
          alt=""
          priority
          fill
          sizes="(min-width: 1024px) 1216px, 1px"
          className="hidden object-cover object-center grayscale lg:block"
        />
        <Image
          src="/assets-v/about-banner-mobile.png"
          alt=""
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 1px"
          className="object-cover object-bottom grayscale lg:hidden"
        />

        <div className="relative mx-auto flex max-w-xl flex-col items-center px-5 pt-9 pb-[clamp(260px,72vw,420px)] text-center sm:px-10 lg:mx-0 lg:min-h-[420px] lg:max-w-[57%] lg:items-start lg:justify-center lg:px-12 lg:py-14 lg:text-left xl:px-16">
          <h1 className="font-heading text-[clamp(1.75rem,7.3vw,3.35rem)] leading-[1.1] font-medium tracking-[-0.035em] uppercase lg:text-[clamp(2.3rem,3.7vw,3.35rem)]">
            Science begins
            <br />
            with curiosity.
          </h1>
          <p className="mt-4 max-w-[415px] text-sm leading-relaxed text-[#484848] sm:text-base lg:text-lg">
            EVEXIA supplies research peptides and laboratory compounds for
            scientific investigation.
          </p>
          <Link href="/shop" className="btn-primary mt-6">
            Explore Collection
            <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function OurPurpose() {
  return (
    <section
      aria-label="Our mission and vision"
      className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pt-16"
    >
      <div className="relative isolate overflow-hidden rounded-[26px] border border-black/[0.065] bg-[#f7f7f7] sm:rounded-[32px]">
        {/* Silver Surface */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20"
          style={{
            background: `
              linear-gradient(
                115deg,
                #eeeeee 0%,
                #fafafa 32%,
                #ffffff 50%,
                #fafafa 68%,
                #eeeeee 100%
              )
            `,
          }}
        />

        {/* Subtle Left Crystal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 -z-10 size-[180px] opacity-[0.12] select-none lg:-bottom-28 lg:-left-28 lg:size-[280px]"
        >
          <Image
            src="/assets-v/crystal.png"
            alt=""
            fill
            sizes="280px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        {/* Subtle Right Crystal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 -z-10 size-[160px] opacity-[0.14] select-none lg:-top-24 lg:-right-24 lg:size-[240px]"
        >
          <Image
            src="/assets-v/crystal.png"
            alt=""
            fill
            sizes="240px"
            className="object-contain mix-blend-multiply"
          />
        </div>

        {/* Content */}
        <div className="relative grid grid-cols-1 px-6 py-7 sm:px-10 sm:py-10 md:grid-cols-2 lg:px-16 lg:py-12">
          {purpose.map(({ title, icon: Icon, text }, index) => (
            <article
              key={title}
              className={`group relative min-w-0 ${
                index === 0
                  ? "pb-7 md:pr-10 md:pb-0 lg:pr-16"
                  : "pt-7 md:pt-0 md:pl-10 lg:pl-16"
              }`}
            >
              {/* Responsive Divider */}
              {index === 1 && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-black/20 to-transparent md:inset-x-auto md:inset-y-0 md:left-0 md:h-auto md:w-px md:bg-linear-to-b"
                />
              )}

              {/* Icon & Heading */}
              <div className="flex items-center gap-3.5 sm:gap-4">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-white/20 bg-linear-to-br from-[#484848] via-[#222222] to-[#101010] text-white shadow-[0_4px_12px_rgba(0,0,0,0.12),inset_0_1px_1px_rgba(255,255,255,0.25)] sm:size-14">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.45}
                    className="size-6 transition-transform duration-500 motion-safe:group-hover:scale-110 sm:size-7"
                  />
                </span>

                <h2 className="font-heading text-[21px] leading-tight font-medium tracking-[-0.025em] text-primary uppercase sm:text-[24px] lg:text-[28px]">
                  {title}
                </h2>
              </div>

              {/* Description */}
              <p className="mt-4 max-w-[440px] font-sans text-sm leading-[1.75] font-normal text-muted sm:text-base lg:mt-5 lg:text-[17px]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResearchValues() {
  return (
    <section
      aria-labelledby="research-values-heading"
      className="px-4 py-12 sm:px-6 lg:px-8 lg:py-20"
      style={{ background: silver }}
    >
      <div className="mx-auto max-w-[1216px]">
        <header className="mb-8 text-center lg:mb-12">
          <h2 id="research-values-heading" className="section-heading">
            What Defines Us
          </h2>
        </header>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {values.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group relative mt-6 rounded-[24px] border border-black/[0.08] bg-white px-5 pt-12 pb-7 text-center shadow-[0_8px_28px_#00000006] transition-shadow duration-300 hover:shadow-[0_12px_32px_#0000000d] lg:px-7 lg:pb-9"
            >
              <div className="absolute top-0 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#f6f6f6] p-1.5">
                <span className="grid size-full place-items-center rounded-full bg-linear-to-br from-[#474747] via-primary to-black text-white shadow-[inset_0_1px_1px_#ffffff50,0_3px_8px_#0002] transition-transform duration-300 motion-safe:group-hover:-translate-y-1">
                  <Icon size={23} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
              <h3 className="font-heading text-lg font-semibold tracking-tight normal-case! lg:text-xl">
                {title}
              </h3>
              <p className="mx-auto mt-2.5 max-w-[36ch] text-sm leading-[1.75] text-muted lg:text-[15px]">
                {text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const reportSteps = [
  {
    icon: ScanLine,
    title: "Read the label",
    detail: "Find the compound name and strength on your vial.",
  },
  {
    icon: Hash,
    title: "Match the batch",
    detail:
      "Compare the batch number on the vial with the number on the report.",
  },
  {
    icon: FileCheck2,
    title: "Review the results",
    detail: "Check the test date and the results listed for that batch.",
  },
];

function BatchGuide() {
  return (
    <section
      aria-labelledby="standards-heading"
      className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 lg:px-8"
    >
      <div className="relative isolate grid overflow-hidden rounded-[28px] bg-[#171719] text-white lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_0%_100%,#424246,transparent_65%)]"
        />
        <Crystal
          className="-bottom-20 -left-16 -z-10 w-[235px] opacity-20 mix-blend-screen lg:-bottom-44 lg:-left-24 lg:w-[415px]"
          sizes="(min-width:1024px) 415px, 235px"
        />
        <Crystal
          className="-top-8 right-0 -z-10 w-24 opacity-30 mix-blend-screen lg:left-[40%] lg:w-36"
          sizes="144px"
        />
        <header className="px-6 pt-9 text-center sm:px-10 lg:p-12 lg:text-left xl:p-16">
          <h2 id="standards-heading" className="section-heading text-white!">
            From Vial
            <br />
            to Report
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/80! sm:text-base lg:mx-0">
            Your batch number connects your vial to its Certificate of Analysis.
          </p>
          <Link href="/coa" className="btn-primary mt-6 ring-1 ring-white/40">
            <FileCheck2 size={18} strokeWidth={1.6} aria-hidden="true" />
            View Lab Reports
            <ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
          </Link>
        </header>
        <ol className="mx-6 my-7 divide-y divide-white/15 sm:mx-10 lg:my-10 lg:mr-12 lg:ml-0 xl:mr-16">
          {reportSteps.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex items-start gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.06] sm:size-11">
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold tracking-tight text-white! normal-case!">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75!">
                  {detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm sm:text-base">
        <p className="text-muted">Can’t find your batch report?</p>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center gap-1.5 font-heading text-sm font-semibold underline-offset-4 hover:underline"
        >
          Contact our team{" "}
          <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-primary">
      <AboutBanner />
      <OurPurpose />
      <ResearchValues />
      <BatchGuide />
    </main>
  );
}
