"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, ExternalLink, Layers } from "lucide-react";
import { projects } from "@/lib/projects";

const heroProjects = projects.slice(0, 4);

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = heroProjects[activeIndex];

  const getDomain = (url) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "live-project";
    }
  };

  return (
    <section
      id="home"
      className="hero-glow relative isolate overflow-hidden bg-[#f3f6fa] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Architectural Grid Mask */}
      <div
        aria-hidden="true"
        className="grid-paper pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_82%)]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          {/* LEFT: Introduction */}
          <div className="min-w-0">
            <div className="reveal-up inline-flex items-center gap-2.5 rounded-full border border-[#c8ddf0] bg-white px-4 py-2 shadow-[0_6px_18px_-6px_rgba(0,90,156,0.16)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.14em] text-[#004478]">
                Available for opportunities
              </span>
            </div>

            <p className="reveal-up mt-6 text-sm font-medium text-[#43556b]">
              Hello, I&apos;m{" "}
              <span className="font-bold text-[#071426]">Rajat Mishra</span> ·
              Lucknow, India
            </p>

            <h1 className="display-font reveal-up mt-3 text-[clamp(2.25rem,4.7vw,3.85rem)] font-bold leading-[1.08] text-[#071426]">
              Full Stack Developer &amp; Expert in{" "}
              <span className="bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                Lucknow, India.
              </span>
            </h1>

            <p className="reveal-up mt-6 max-w-xl text-base leading-7 text-[#43556b] sm:text-[17px] sm:leading-8">
              I&apos;m Rajat Mishra, a Full Stack Developer and Full Stack Web
              Expert in Lucknow specializing in React.js, Next.js, JavaScript,
              PHP, Laravel, and MySQL. I build fast, scalable web applications
              and e-commerce storefronts for startups and businesses across
              Lucknow, including Gomti Nagar and Vibhuti Khand.
            </p>

            {/* Primary Actions */}
            <div className="reveal-up mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/project"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(0,90,156,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(0,90,156,0.6)]"
              >
                Explore my work
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <a
                href="/resume/Rajat-Mishra-Resume.pdf"
                download="Rajat-Mishra-Resume.pdf"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-7 py-3.5 text-sm font-semibold text-[#071426] shadow-[0_6px_18px_-6px_rgba(7,20,38,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005a9c] hover:text-[#005a9c]"
              >
                <Download
                  size={16}
                  className="text-[#005a9c] transition-transform duration-200 group-hover:translate-y-0.5"
                />
                Download Resume
              </a>
            </div>

            {/* Key Metrics Strip with Curved Top Border */}
            <div className="pro-card-static reveal-up mt-10 grid max-w-lg grid-cols-3 divide-x divide-[#e4ecf5] rounded-2xl py-4">
              <div className="px-3 sm:px-4">
                <p className="whitespace-nowrap text-lg font-bold tracking-tight text-[#071426] sm:text-2xl">
                  2+ yrs
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#64748b] sm:text-xs">
                  Experience
                </p>
              </div>
              <div className="px-3 sm:px-4">
                <p className="whitespace-nowrap text-lg font-bold tracking-tight text-[#071426] sm:text-2xl">
                  {projects.length}+
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#64748b] sm:text-xs">
                  Live Projects
                </p>
              </div>
              <div className="px-3 sm:px-4">
                <p className="whitespace-nowrap text-lg font-bold tracking-tight text-[#005a9c] sm:text-2xl">
                  Full Stack
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#64748b] sm:text-xs">
                  Next.js · PHP
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Project Browser Showcase */}
          <div className="min-w-0">
            <div className="pro-card-static rounded-2xl p-2.5 sm:p-3">
              {/* Browser Chrome */}
              <div className="flex items-center justify-between gap-3 rounded-t-xl border-b border-[#dce5f0] bg-[#f3f6fa] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#005a9c]/35" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#005a9c]/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#005a9c]/20" />
                </div>

                <div className="mono-font flex min-w-0 flex-1 items-center justify-center truncate rounded-md border border-[#dce5f0] bg-white px-3 py-1 text-[11px] text-[#43556b]">
                  {getDomain(currentProject.url)}
                </div>

                <a
                  href={currentProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${currentProject.title}`}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#dce5f0] bg-white text-[#005a9c] transition-colors hover:bg-[#005a9c] hover:text-white"
                >
                  <ExternalLink size={13} />
                </a>
              </div>

              {/* Project Screenshot Viewport */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-b-xl bg-[#edf4fa]">
                <Image
                  key={currentProject.image}
                  src={currentProject.image}
                  alt={currentProject.imageAlt}
                  fill
                  priority
                  quality={88}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-top transition-transform duration-500"
                />
              </div>

              {/* Active Project Footer Info */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1.5 pb-1">
                <div className="min-w-0">
                  <p className="mono-font text-[10px] font-semibold uppercase tracking-[0.14em] text-[#005a9c]">
                    {currentProject.category}
                  </p>
                  <p className="truncate text-sm font-bold text-[#071426]">
                    {currentProject.title}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {currentProject.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#d6e4f2] bg-[#edf4fa] px-2.5 py-1 text-[11px] font-semibold text-[#004478]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project Switcher Thumbnails */}
            <div className="mt-3.5 grid grid-cols-4 gap-2.5">
              {heroProjects.map((proj, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`group overflow-hidden rounded-xl border bg-white p-1 text-left transition-all ${
                      active
                        ? "border-[#005a9c] border-t-[3px] border-t-[#005a9c] shadow-[0_8px_20px_-6px_rgba(0,90,156,0.3)] ring-2 ring-[#005a9c]/15"
                        : "border-[#dce5f0] shadow-xs hover:border-[#9dc0df]"
                    }`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-[#f3f6fa]">
                      <Image
                        src={proj.image}
                        alt={proj.title}
                        fill
                        sizes="120px"
                        className="object-cover object-top"
                      />
                    </div>
                    <p
                      className={`mt-1.5 truncate px-1 text-[11px] font-semibold ${
                        active ? "text-[#005a9c]" : "text-[#43556b]"
                      }`}
                    >
                      {proj.title.split(" ")[0]}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#64748b]">
              <span className="inline-flex items-center gap-1.5">
                <Layers size={13} className="text-[#005a9c]" />
                Real production &amp; freelance builds
              </span>
              <Link
                href="/project"
                className="font-semibold text-[#005a9c] transition-colors hover:text-[#004478]"
              >
                View all {projects.length} →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
