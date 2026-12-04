import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";

const COLUMN_CONFIGS = [
  {
    id: "col-up-left",
    direction: "up",
    duration: "28s",
    items: projects.filter((_, index) => index % 3 === 0),
    className: "",
  },
  {
    id: "col-down-mid",
    direction: "down",
    duration: "34s",
    items: projects.filter((_, index) => index % 3 === 1),
    className: "",
  },
  {
    id: "col-up-right",
    direction: "up",
    duration: "30s",
    items: projects.filter((_, index) => index % 3 === 2),
    className: "hidden sm:block",
  },
];

function MarqueeColumn({ items, direction, duration, className }) {
  const trackClass =
    direction === "down" ? "marquee-track-down" : "marquee-track-up";

  const renderGroup = (isClone) => (
    <div
      className="flex flex-col gap-3 pb-3"
      aria-hidden={isClone || undefined}
    >
      {items.map((project, index) => (
        <a
          key={`${isClone ? "clone" : "primary"}-${project.title}`}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isClone ? -1 : undefined}
          aria-label={isClone ? undefined : `Visit ${project.title} live website`}
          className="group/card block overflow-hidden rounded-xl border border-[#dce5f0] border-t-[3px] border-t-[#005a9c] bg-white shadow-[0_8px_20px_-8px_rgba(7,20,38,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005a9c]/55 hover:shadow-[0_14px_28px_-10px_rgba(0,90,156,0.28)]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf4fa]">
            <Image
              src={project.image}
              alt={isClone ? "" : project.imageAlt}
              fill
              loading="eager"
              sizes="(max-width: 640px) 46vw, 190px"
              className="object-cover object-top transition-transform duration-500 group-hover/card:scale-[1.04]"
            />
          </div>
          <div className="flex items-center justify-between gap-1.5 border-t border-[#e8eff7] bg-white px-2.5 py-2">
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold leading-tight text-[#071426]">
                {project.title}
              </p>
              <p className="truncate text-[10px] font-medium text-[#556982]">
                {project.category}
              </p>
            </div>
            <ArrowUpRight
              size={12}
              className="shrink-0 text-[#005a9c] transition-transform duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </a>
      ))}
    </div>
  );

  return (
    <div className={`relative h-full overflow-hidden ${className}`}>
      <div
        className={`${trackClass} flex flex-col`}
        style={{ "--marquee-duration": duration }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export default function ProjectHeroSlider() {
  return (
    <div
      className="marquee-showcase relative h-[380px] w-full overflow-hidden rounded-2xl border border-[#dce5f0] border-t-4 border-t-[#005a9c] bg-[#eaf1f8] p-2.5 shadow-[0_24px_54px_-16px_rgba(0,90,156,0.24)] sm:h-[440px] sm:p-3 lg:h-[470px]"
      aria-label="Live scrolling showcase of Rajat Mishra projects"
    >
      {/* Top & bottom gradient fade masks for smooth continuous entry/exit */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#eaf1f8] via-[#eaf1f8]/65 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-12 bg-gradient-to-t from-[#eaf1f8] via-[#eaf1f8]/70 to-transparent"
        aria-hidden="true"
      />

      <div className="grid h-full grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
        {COLUMN_CONFIGS.map((col) => (
          <MarqueeColumn
            key={col.id}
            items={col.items}
            direction={col.direction}
            duration={col.duration}
            className={col.className}
          />
        ))}
      </div>
    </div>
  );
}
