"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";

export default function Projects() {
  const initialIndex = projects.length > 4 ? 4 : 0;
  const [projectIndex, setProjectIndex] = useState(initialIndex);
  const nextProject = () =>
    setProjectIndex((current) => (current + 1) % projects.length);
  const previousProject = () =>
    setProjectIndex((current) => (current - 1 + projects.length) % projects.length);
  const project = projects[projectIndex];

  const getDomain = (url) => {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return "live-project";
    }
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#071426] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="grid-paper-dark pointer-events-none absolute inset-0 opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#005a9c]/20 blur-3xl"
      />

      <div className="container-page relative">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#38bdf8]" />
              <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                04 / Selected Work
              </p>
            </div>

            <h2 className="display-font text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Case studies{" "}
              <span className="text-[#38bdf8]">running in production.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-300/80 sm:text-base">
              Custom full-stack applications, multi-role portals, and retail
              storefronts engineered from schema design to launch.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3">
            <Link
              href="/project"
              className="mr-2 hidden rounded-full border border-[#1d3a5f] bg-[#0c1f38] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38bdf8] hover:text-white sm:inline-flex"
            >
              View all ({projects.length})
            </Link>

            <button
              type="button"
              aria-label="Previous project"
              onClick={previousProject}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#1d3a5f] bg-[#0c1f38] text-slate-200 transition-all hover:border-[#38bdf8] hover:bg-[#005a9c] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Next project"
              onClick={nextProject}
              className="grid h-11 w-11 place-items-center rounded-full border border-[#1d3a5f] bg-[#0c1f38] text-slate-200 transition-all hover:border-[#38bdf8] hover:bg-[#005a9c] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Featured Project Showcase */}
        {projects.length > 0 && (
          <div className="pro-card-dark-static overflow-hidden rounded-2xl">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              {/* Screenshot inside Clean Browser Chrome */}
              <div className="flex flex-col border-b border-[#193354] bg-[#050e1c] p-3 sm:p-4 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between gap-3 rounded-t-xl border border-[#193354] bg-[#0b1b30] px-3.5 py-2">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/15" />
                  </div>
                  <span className="mono-font truncate text-[11px] text-slate-300">
                    {getDomain(project.url)}
                  </span>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="text-slate-300 transition-colors hover:text-[#38bdf8]"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>

                <div className="group relative aspect-[16/10] flex-1 overflow-hidden rounded-b-xl border-x border-b border-[#193354] bg-[#091526]">
                  <Image
                    key={project.image}
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    priority={projectIndex === 0}
                    quality={88}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-[#38bdf8]/30 bg-[#005a9c]/35 px-3 py-1 text-xs font-semibold text-[#7dd3fc]">
                      {project.type || project.category}
                    </span>

                    <span className="mono-font text-xs text-slate-400">
                      {String(projectIndex + 1).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="display-font mt-6 break-words text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                    {project.description}
                  </p>

                  {project.stack.length > 0 && (
                    <div className="mt-7">
                      <p className="mono-font mb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-[#1d3a5f] bg-[#0f2644] px-3 py-1.5 text-xs font-medium text-slate-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.extraLinks?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.extraLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1d3a5f] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#38bdf8] hover:text-white"
                        >
                          {link.label}
                          <ArrowUpRight size={13} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Controls */}
                <div className="mt-8 border-t border-[#193354] pt-6">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-fit items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0284c7] to-[#005a9c] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(2,132,199,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(56,189,248,0.45)]"
                      >
                        Visit live site
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    )}

                    <div
                      className="flex flex-wrap items-center gap-1.5"
                      aria-label="Choose a project"
                    >
                      {projects.map((item, index) => (
                        <button
                          key={item.title}
                          type="button"
                          aria-label={`View ${item.title}`}
                          aria-current={index === projectIndex ? "true" : undefined}
                          onClick={() => setProjectIndex(index)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            index === projectIndex
                              ? "w-7 bg-[#38bdf8]"
                              : "w-1.5 bg-[#1d3a5f] hover:bg-[#38bdf8]/60"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile View All Link */}
        <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
          <span>React · Next.js · PHP · Magento · WordPress</span>
          <Link
            href="/project"
            className="font-semibold text-[#7dd3fc] hover:text-white"
          >
            All {projects.length} projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
