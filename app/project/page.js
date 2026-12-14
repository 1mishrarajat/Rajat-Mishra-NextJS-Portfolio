import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCatalog from "@/components/ProjectCatalog";
import ProjectHeroSlider from "@/components/ProjectHeroSlider";
import JsonLd from "@/components/JsonLd";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { projects } from "@/lib/projects";
import { buildAlternates, buildUrl, getProjectsSchema } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "Projects | Full Stack Developer in Lucknow – Rajat Mishra",
  },
  description:
    "Explore 15+ React, Next.js, PHP, Magento & WordPress projects built by Full Stack Expert Rajat Mishra in Lucknow.",
  keywords: [
    "Full Stack Developer Projects",
    "Full Stack Expert in Lucknow",
    "React Next.js Portfolio Lucknow",
    "PHP CodeIgniter 4 & Symfony Projects Lucknow",
    "Magento WordPress Developer Lucknow",
  ],
  alternates: buildAlternates("/project"),
  openGraph: {
    title: "Projects | Full Stack Developer in Lucknow – Rajat Mishra",
    description:
      "Explore 15+ React, Next.js, PHP, Magento & WordPress projects built by Full Stack Expert Rajat Mishra in Lucknow.",
    url: buildUrl("/project"),
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },
};

export default function ProjectPage() {
  return (
    <>
      <JsonLd data={getProjectsSchema()} />
      <Navbar />

      <main className="overflow-hidden bg-[#f3f6fa] pt-[76px] text-[#071426]">
        {/* PROJECTS HERO */}
        <section className="hero-glow relative isolate overflow-hidden border-b border-[#dce5f0] bg-white py-12 sm:py-14 lg:py-16">
          <div
            aria-hidden="true"
            className="grid-paper pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
          />

          <div className="container-page relative">
            <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
              {/* LEFT CONTENT */}
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Selected Work · {projects.length} Projects
                  </p>
                </div>

                <h1 className="display-font mt-5 text-4xl font-bold leading-[1.08] text-[#071426] sm:text-5xl lg:text-[3.5rem]">
                  Thoughtful engineering.{" "}
                  <span className="bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                    Practical outcomes.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-7 text-[#43556b] sm:text-[17px]">
                  Production websites, e-commerce storefronts, and full-stack
                  web applications built for businesses, academic publishers,
                  and startups.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(0,90,156,0.6)]"
                  >
                    Browse all projects
                    <ArrowUpRight size={15} />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-6 py-3 text-sm font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                  >
                    Start a project
                  </Link>
                </div>
              </div>

              {/* RIGHT ANIMATED MULTI-COLUMN PROJECT SLIDER */}
              <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
                <ProjectHeroSlider />
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PROJECT CATALOG */}
        <ProjectCatalog />

        {/* CTA BAND */}
        <section className="bg-[#071426] py-14 text-white sm:py-16">
          <div className="container-page grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[#7dd3fc]">
                <Sparkles size={16} />
                <p className="mono-font text-xs font-semibold uppercase tracking-[0.18em]">
                  Next Release
                </p>
              </div>
              <h2 className="display-font mt-3 text-3xl font-bold leading-tight sm:text-4xl">
                Planning a custom build or site upgrade?
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-300/80 sm:text-base">
                Share what you are launching—whether a SaaS dashboard,
                custom e-commerce storefront, or business portal—and we will
                map a clear delivery timeline.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0284c7] to-[#005a9c] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(2,132,199,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(56,189,248,0.45)]"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
