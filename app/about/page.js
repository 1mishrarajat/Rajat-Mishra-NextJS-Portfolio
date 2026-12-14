import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";
import { projects } from "@/lib/projects";
import { buildAlternates, buildUrl, getAboutSchema } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "About Rajat Mishra | Full Stack Expert in Lucknow",
  },
  description:
    "Learn about Rajat Mishra — Full Stack Developer in Lucknow (B.Tech ECE, Risecore Technologies) building React, Next.js & PHP web apps.",
  keywords: [
    "Rajat Mishra",
    "Full Stack Developer",
    "Full Stack Developer in Lucknow",
    "Full Stack Expert in Lucknow",
    "Web Developer in Lucknow",
    "React Developer in Lucknow",
    "Next.js Developer in Lucknow",
    "Web Development Gomti Nagar",
    "Web Developer Vibhuti Khand",
  ],
  alternates: buildAlternates("/about"),
  openGraph: {
    title: "About Rajat Mishra | Full Stack Expert in Lucknow",
    description:
      "Learn about Rajat Mishra — Full Stack Developer in Lucknow (B.Tech ECE, Risecore Technologies) building React, Next.js & PHP web apps.",
    url: buildUrl("/about"),
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const milestones = [
  {
    period: "Dec 2024 — Present",
    badge: "Career · Lucknow",
    title: "Full Stack Developer",
    organization: "Risecore Technologies Pvt. Ltd.",
    detail:
      "Delivering multi-client web applications, peer-reviewed publishing platforms, custom PHP / CodeIgniter 4 & Symfony backends, and Magento 2 Hyvä storefronts.",
    icon: Briefcase,
  },
  {
    period: "Sept — Nov 2024",
    badge: "Training",
    title: "Full-Stack Engineering Apprenticeship",
    organization: "Risecore Technologies Pvt. Ltd.",
    detail:
      "Intensive training in MVC application architecture, relational database modeling with MySQL, REST APIs, and responsive frontend systems.",
    icon: Code2,
  },
  {
    period: "2020 — 2024 · 75%",
    badge: "Education · Raebareli, UP",
    title: "B.Tech in Electronics & Communication (ECE)",
    organization: "Feroze Gandhi Institute of Engineering & Technology",
    detail:
      "Built strong analytical, algorithmic, and hardware-software systems foundations before transitioning full-time into production web engineering.",
    icon: GraduationCap,
  },
];

const workingStandards = [
  {
    number: "01",
    title: "Direct Engineer Ownership",
    description:
      "You work directly with the engineer designing the schema, building the UI, and deploying the code—no handoff friction or hidden layers.",
    icon: Users,
  },
  {
    number: "02",
    title: "Speed, Accessibility & SEO",
    description:
      "Every page is structured for semantic headings, Schema.org clarity, responsive layouts, and lean asset delivery from day one.",
    icon: Award,
  },
  {
    number: "03",
    title: "Clean Maintainable Handover",
    description:
      "Modular codebases, organized Git commits, and clear environment setup ensure your in-house team or future hires can extend work smoothly.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getAboutSchema()} />
      <Navbar />

      <main className="overflow-hidden bg-[#f3f6fa] pt-[76px] text-[#071426]">
        {/* BIOGRAPHY HERO */}
        <section className="hero-glow border-b border-[#dce5f0] bg-white py-14 sm:py-16">
          <div className="container-page">
            <div className="grid items-center gap-12 lg:grid-cols-[0.84fr_1.16fr] lg:gap-16">
              {/* PROFILE PHOTO */}
              <div className="relative mx-auto w-full max-w-[420px] lg:mx-0">
                <div className="pro-card-static overflow-hidden rounded-2xl p-2">
                  <div className="overflow-hidden rounded-xl bg-[#edf4fa]">
                    <Image
                      src="/images/rajat-mishra.jpg"
                      alt="Rajat Mishra, Full Stack Developer based in Lucknow, India"
                      width={1024}
                      height={1536}
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="block h-auto max-h-[520px] w-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* PERSONAL STORY */}
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-3.5 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#005a9c]" />
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.14em] text-[#004478]">
                    Biography &amp; Background
                  </span>
                </div>

                <h1 className="display-font mt-6 text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-5xl">
                  Rajat Mishra{" "}
                  <span className="block bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                    B.Tech Engineer &amp; Full Stack Builder
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-[#43556b]">
                  I graduated with a B.Tech in Electronics &amp; Communication
                  Engineering from FGIET Raebareli before specializing in modern
                  full-stack web software in Lucknow. Working closely with
                  agencies, founders, and academic publishers taught me to balance
                  crisp UI ergonomics with durable backend data modeling.
                </p>

                <p className="mt-4 max-w-xl text-base leading-8 text-[#43556b]">
                  Whether collaborating on-site across Gomti Nagar and Vibhuti
                  Khand or async with remote teams worldwide, I care deeply about
                  shipping software that stays fast, readable, and effortless for
                  end users.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="/resume/Rajat-Mishra-Resume.pdf"
                    download="Rajat-Mishra-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(0,90,156,0.6)]"
                  >
                    <Download size={15} />
                    Download Resume (PDF)
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-6 py-3 text-sm font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                  >
                    Get in touch
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION & CAREER FOUNDATION */}
        <section className="py-14 sm:py-16">
          <div className="container-page">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                  Education &amp; Journey
                </p>
              </div>
              <h2 className="display-font mt-4 text-3xl font-bold leading-tight text-[#071426] sm:text-4xl">
                Academic roots to{" "}
                <span className="text-[#005a9c]">production shipping.</span>
              </h2>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {milestones.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="pro-card group flex flex-col rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="mono-font rounded-lg bg-[#edf4fa] px-2.5 py-1 text-[11px] font-bold text-[#005a9c]">
                        {item.badge}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-colors group-hover:bg-[#005a9c] group-hover:text-white">
                        <Icon size={18} />
                      </span>
                    </div>

                    <p className="mono-font mt-5 text-xs font-semibold text-[#64748b]">
                      {item.period}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#071426]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#005a9c]">
                      {item.organization}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-[#43556b]">
                      {item.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* WORKING STANDARDS */}
        <section className="border-y border-[#dce5f0] bg-white py-14 sm:py-16">
          <div className="container-page">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Collaboration Standards
                  </p>
                </div>
                <h2 className="display-font mt-4 text-3xl font-bold leading-tight text-[#071426] sm:text-4xl">
                  What teams &amp; founders{" "}
                  <span className="text-[#005a9c]">can expect.</span>
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[#43556b] sm:text-base">
                Clear milestones, testable previews, and disciplined engineering
                habits designed to save teams rework after launch.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {workingStandards.map(({ number, title, description, icon: Icon }) => (
                <article key={number} className="pro-card group rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="mono-font rounded-lg bg-[#edf4fa] px-2.5 py-1 text-xs font-bold text-[#005a9c]">
                      {number}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-colors group-hover:border-[#005a9c] group-hover:bg-[#005a9c] group-hover:text-white">
                      <Icon size={18} />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-tight text-[#071426]">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-7 text-[#43556b]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPLORE FURTHER BAND */}
        <section className="py-12 sm:py-14">
          <div className="container-page">
            <div className="pro-card-static flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="mono-font text-xs font-semibold uppercase tracking-[0.18em] text-[#005a9c]">
                  Next Step
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#071426]">
                  Explore live work or discuss an opening.
                </h2>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/project"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5"
                >
                  Browse {projects.length} projects
                  <ArrowUpRight size={15} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-[#f3f6fa] px-5 py-3 text-sm font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                >
                  View services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
