import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import ServicesFaq from "@/components/ServicesFaq";
import {
  ArrowUpRight,
  Check,
  Clock,
  Code2,
  Database,
  Globe,
  Layers3,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { projects } from "@/lib/projects";
import { buildAlternates, buildUrl, getSlugSchema } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "Web Services in Lucknow | Full Stack Expert – Rajat Mishra",
  },
  description:
    "Full stack web development, React, Next.js, PHP, CodeIgniter 4, Symfony & Magento services by Rajat Mishra in Lucknow.",
  keywords: [
    "Full Stack Web Development Services Lucknow",
    "Full Stack Expert in Lucknow",
    "React Next.js Developer Lucknow",
    "PHP CodeIgniter 4 & Symfony Developer Lucknow",
    "Magento 2 Hyva Developer India",
    "WordPress Website Developer Lucknow",
  ],
  alternates: buildAlternates("/services"),
  openGraph: {
    title: "Web Services in Lucknow | Full Stack Expert – Rajat Mishra",
    description:
      "Full stack web development, React, Next.js, PHP, CodeIgniter 4, Symfony & Magento services by Rajat Mishra in Lucknow.",
    url: buildUrl("/services"),
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },
};

const servicePillars = [
  {
    no: "01",
    title: "Frontend Engineering",
    query: "Web App",
    summary:
      "Fast, responsive user interfaces built with modern component systems, clean accessibility, and search-friendly rendering.",
    icon: Code2,
    deliverables: [
      "Next.js App Router & React SPAs",
      "Responsive Tailwind CSS UI systems",
      "Core Web Vitals & SEO optimization",
      "Interactive dashboards & landing pages",
    ],
    stack: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"],
  },
  {
    no: "02",
    title: "Backend & REST APIs",
    query: "Web App",
    summary:
      "Dependable server-side architectures, clean relational schemas, and secure API integrations tailored to business logic.",
    icon: Layers3,
    deliverables: [
      "PHP, CodeIgniter 4 & Symfony applications",
      "MySQL schema design & query optimization",
      "Authentication, admin panels & role control",
      "PDF generation, email automation & webhooks",
    ],
    stack: ["PHP", "CodeIgniter 4", "Symfony", "MySQL"],
  },
  {
    no: "03",
    title: "E-Commerce & CMS",
    query: "E-Commerce Store",
    summary:
      "High-converting storefronts and content websites customized for speed, effortless catalog management, and reliable checkout.",
    icon: ShoppingBag,
    deliverables: [
      "Magento 2 & Hyvä Theme customization",
      "WordPress & WooCommerce custom builds",
      "Shopify storefront setup & styling",
      "Payment gateway & catalog integration",
    ],
    stack: ["Magento 2", "Hyvä", "WordPress", "Shopify"],
  },
];

const engagementModels = [
  {
    badge: "Most Popular",
    featured: true,
    title: "Custom Web Application",
    idealFor: "Startups, SaaS MVPs & internal business portals",
    description:
      "End-to-end architecture from UI layout and database schema to API endpoints and production deployment.",
    points: [
      "Full frontend + backend ownership",
      "Clean, documented React / Next.js / PHP codebase",
      "Milestone demos and staging verification",
    ],
  },
  {
    badge: "Commerce",
    featured: false,
    title: "E-Commerce & Business Sites",
    idealFor: "Retail brands, clinics, service firms & publishers",
    description:
      "High-performance storefronts and company websites engineered for mobile speed, SEO visibility, and easy content updates.",
    points: [
      "Magento 2 / Hyvä, WordPress or Next.js builds",
      "Mobile-first UI & fast asset optimization",
      "Structured SEO metadata & Schema.org setup",
    ],
  },
  {
    badge: "Support",
    featured: false,
    title: "Refinement & Maintenance",
    idealFor: "Existing websites needing speed, fixes or new features",
    description:
      "Targeted upgrades for slow sites, UI polish, PHP runtime security patching, or new API integrations.",
    points: [
      "Performance & Core Web Vitals tuning",
      "PHP / WordPress / Magento updates & fixes",
      "Responsive UI improvements across viewports",
    ],
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Scope & Estimate",
    text: "Confirm key workflows, third-party integrations, target timeline, and milestone pricing before kickoff.",
    icon: Globe,
  },
  {
    step: "02",
    title: "Prototype & Schema",
    text: "Approve page wireframes, relational database tables, and API contracts early so revisions stay inexpensive.",
    icon: Database,
  },
  {
    step: "03",
    title: "Staging Previews",
    text: "Review working builds on a live preview link as modules are completed—no waiting until launch week.",
    icon: Code2,
  },
  {
    step: "04",
    title: "QA & Handover",
    text: "Verify Core Web Vitals, forms, SEO metadata, and Git repository handover prior to going live.",
    icon: Rocket,
  },
];

export default function ServicesPage() {
  const sampleOne = projects[0];
  const sampleTwo = projects[4];

  return (
    <>
      <JsonLd data={getSlugSchema("services")} />
      <Navbar />

      <main className="overflow-hidden bg-[#f3f6fa] pt-[76px] text-[#071426]">
        {/* HERO */}
        <section className="hero-glow relative isolate border-b border-[#dce5f0] bg-white py-14 sm:py-20">
          <div
            aria-hidden="true"
            className="grid-paper pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
          />

          <div className="container-page">
            <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-3.5 py-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#004478]">
                    Web Development Services · Lucknow &amp; Remote
                  </span>
                </div>

                <h1 className="display-font mt-5 text-4xl font-bold leading-[1.07] text-[#071426] sm:text-5xl lg:text-[3.4rem]">
                  Full stack services built for{" "}
                  <span className="bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                    real-world products.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-7 text-[#43556b] sm:text-[17px] sm:leading-8">
                  From high-converting React and Next.js interfaces to custom
                  PHP, CodeIgniter 4, Symfony, WordPress, and Magento 2
                  backends—engineered for speed, clarity, and long-term
                  reliability.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(0,90,156,0.48)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(0,90,156,0.6)]"
                  >
                    Request a project quote
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>

                  <Link
                    href="/project"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-6 py-3.5 text-sm font-semibold text-[#071426] shadow-xs transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                  >
                    See {projects.length} live builds
                  </Link>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#64748b]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} className="text-[#005a9c]" />
                    Response within 24 hours
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-600" />
                    Clean, maintainable handover
                  </span>
                </div>
              </div>

              {/* Right Delivery & Shipped Evidence Panel */}
              <div className="pro-card-dark-static rounded-2xl p-5 text-white sm:p-6">
                <div className="flex items-center justify-between border-b border-[#193354] pb-4">
                  <div>
                    <p className="mono-font text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">
                      Production Capabilities
                    </p>
                    <p className="mt-1 text-base font-bold text-white">
                      Frontend · Backend · Commerce
                    </p>
                  </div>
                  <span className="mono-font rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                    Available
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="overflow-hidden rounded-xl border border-[#193354] bg-[#071426]">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={sampleOne.image}
                        alt={sampleOne.imageAlt}
                        fill
                        sizes="240px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="truncate text-xs font-semibold text-white">
                        {sampleOne.title}
                      </p>
                      <p className="mono-font text-[10px] text-[#7dd3fc]">
                        Next.js · React
                      </p>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-[#193354] bg-[#071426]">
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={sampleTwo.image}
                        alt={sampleTwo.imageAlt}
                        fill
                        sizes="240px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="truncate text-xs font-semibold text-white">
                        {sampleTwo.title}
                      </p>
                      <p className="mono-font text-[10px] text-[#7dd3fc]">
                        PHP · MySQL · API
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 divide-x divide-[#193354] rounded-xl border border-[#193354] bg-[#071426]/80 py-3 text-center">
                  <div>
                    <p className="text-base font-bold text-white">&lt; 24h</p>
                    <p className="text-[11px] text-slate-400">Initial Reply</p>
                  </div>
                  <div>
                    <p className="text-base font-bold text-white">1–6 wk</p>
                    <p className="text-[11px] text-slate-400">Delivery Cycle</p>
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#38bdf8]">Git + Docs</p>
                    <p className="text-[11px] text-slate-400">Full Handover</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE SERVICE PILLARS */}
        <section className="py-14 sm:py-20">
          <div className="container-page">
            <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Core Services
                  </p>
                </div>
                <h2 className="display-font text-3xl font-bold tracking-tight text-[#071426] sm:text-4xl">
                  What I can build for you.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#43556b]">
                Every service covers responsive UI, clean code organization, and
                production deployment.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {servicePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={pillar.no}
                    className="pro-card group flex flex-col rounded-2xl p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between">
                      <span className="mono-font rounded-lg bg-[#edf4fa] px-2.5 py-1 text-xs font-bold text-[#005a9c]">
                        {pillar.no}
                      </span>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-colors group-hover:border-[#005a9c] group-hover:bg-[#005a9c] group-hover:text-white">
                        <Icon size={20} strokeWidth={1.85} />
                      </div>
                    </div>

                    <h3 className="mt-6 text-xl font-bold tracking-tight text-[#071426]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#43556b]">
                      {pillar.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#e8eff7] pt-5">
                      {pillar.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#33465c]"
                        >
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-[#005a9c]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {pillar.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#d6e4f2] bg-[#f3f6fa] px-2.5 py-1 text-xs font-semibold text-[#004478]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/contact?service=${encodeURIComponent(pillar.query)}`}
                      className="mt-auto pt-6"
                    >
                      <span className="inline-flex w-full items-center justify-between border-t border-[#e8eff7] pt-4 text-sm font-semibold text-[#071426] transition-colors group-hover:text-[#005a9c]">
                        <span>Inquire about {pillar.title}</span>
                        <ArrowUpRight size={16} />
                      </span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ENGAGEMENT MODELS */}
        <section className="relative overflow-hidden bg-[#071426] py-14 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="grid-paper-dark pointer-events-none absolute inset-0 opacity-50"
          />

          <div className="container-page relative">
            <div className="mb-10 max-w-2xl">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-[#38bdf8]" />
                <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                  Engagement Models
                </p>
              </div>
              <h2 className="display-font text-3xl font-bold leading-tight sm:text-4xl">
                Flexible ways to{" "}
                <span className="text-[#38bdf8]">work together.</span>
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {engagementModels.map((model) => (
                <article
                  key={model.title}
                  className={`pro-card-dark flex flex-col rounded-2xl p-6 sm:p-7 ${
                    model.featured ? "ring-1 ring-[#38bdf8]/40" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`mono-font rounded-full px-3 py-1 text-[11px] font-semibold ${
                        model.featured
                          ? "bg-gradient-to-r from-[#0284c7] to-[#005a9c] text-white"
                          : "border border-[#1d3a5f] bg-[#0f2644] text-[#7dd3fc]"
                      }`}
                    >
                      {model.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#7dd3fc]">
                    Ideal for: {model.idealFor}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {model.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#193354] pt-5 text-sm text-slate-300">
                    {model.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-[#38bdf8]"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                      model.featured
                        ? "bg-gradient-to-r from-[#0284c7] to-[#005a9c] text-white shadow-[0_10px_24px_-6px_rgba(2,132,199,0.5)] hover:-translate-y-0.5"
                        : "border border-[#1d3a5f] bg-[#0f2644] text-white hover:border-[#38bdf8] hover:bg-[#005a9c]"
                    }`}
                  >
                    Discuss scope
                    <ArrowUpRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORKFLOW & FAQ */}
        <section className="border-b border-[#dce5f0] bg-white py-14 sm:py-20">
          <div className="container-page">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              {/* Workflow */}
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Delivery Process
                  </p>
                </div>
                <h2 className="display-font text-3xl font-bold tracking-tight text-[#071426]">
                  How a project moves from brief to launch.
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {workflowSteps.map(({ step, title, text, icon: Icon }) => (
                    <div key={step} className="pro-card rounded-2xl p-5">
                      <div className="flex items-center justify-between">
                        <span className="mono-font rounded-md bg-[#edf4fa] px-2 py-0.5 text-xs font-bold text-[#005a9c]">
                          {step}
                        </span>
                        <Icon size={17} className="text-[#005a9c]" />
                      </div>
                      <h3 className="mt-3 text-base font-bold text-[#071426]">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-[#43556b]">
                        {text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive FAQ */}
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Common Questions
                  </p>
                </div>
                <h2 className="display-font text-3xl font-bold tracking-tight text-[#071426]">
                  Answers before we start.
                </h2>

                <div className="mt-8">
                  <ServicesFaq />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-12 sm:py-16">
          <div className="container-page">
            <div className="pro-card-static flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-[#005a9c]">
                  <Sparkles size={15} />
                  <span className="mono-font text-xs font-semibold uppercase tracking-[0.16em]">
                    Project Estimate
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#071426] sm:text-3xl">
                  Need a tailored scope &amp; delivery plan?
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#43556b]">
                  Share your goals or existing URL and I&apos;ll reply with a
                  clear technical recommendation and schedule.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(0,90,156,0.6)]"
              >
                Request scope review
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
