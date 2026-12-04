"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, projectCategories } from "@/lib/projects";

export default function ProjectCatalog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="catalog" className="py-14 sm:py-16">
      <div className="container-page">
        {/* Header & Filter Bar */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
              Project Archive
            </p>
            <h2 className="display-font mt-2 text-3xl font-bold tracking-tight text-[#071426] sm:text-4xl">
              Shipped work, built with purpose.
            </h2>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "border-[#005a9c] bg-[#005a9c] text-white shadow-[0_6px_16px_-4px_rgba(0,90,156,0.45)]"
                      : "border-[#dce5f0] bg-white text-[#43556b] hover:border-[#005a9c] hover:text-[#005a9c]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mb-6 text-xs font-medium text-[#64748b]">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.title}
              className="pro-card group flex min-w-0 flex-col overflow-hidden rounded-2xl"
            >
              {/* Browser Top Strip + Real Screenshot */}
              <div className="border-b border-[#dce5f0] bg-[#f3f6fa]">
                <div className="flex items-center gap-1.5 border-b border-[#e4ecf5] px-3.5 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#005a9c]/35" />
                  <span className="h-2 w-2 rounded-full bg-[#005a9c]/25" />
                  <span className="h-2 w-2 rounded-full bg-[#005a9c]/15" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#edf4fa]">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    quality={86}
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.14em] text-[#005a9c]">
                    {project.type || project.category}
                  </span>

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-colors hover:border-[#005a9c] hover:bg-[#005a9c] hover:text-white"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-bold leading-snug tracking-tight text-[#071426]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-[#43556b]">
                  {project.description}
                </p>

                {project.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#d6e4f2] bg-[#f3f6fa] px-2.5 py-1 text-[11px] font-semibold text-[#004478]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {project.extraLinks?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-4">
                    {project.extraLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#005a9c] hover:underline"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[#071426] transition-colors hover:text-[#005a9c]"
                  >
                    <span className="inline-flex w-full items-center justify-between border-t border-[#e8eff7] pt-4">
                      <span>View live project</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
