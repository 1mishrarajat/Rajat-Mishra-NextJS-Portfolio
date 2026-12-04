import Link from "next/link";
import { ArrowUpRight, Compass, Layout, Code2, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    tag: "Discover",
    title: "Understand",
    description:
      "Start by understanding business goals, user workflows, and the core problem that needs to be solved.",
    icon: Compass,
  },
  {
    number: "02",
    tag: "Structure",
    title: "Design",
    description:
      "Plan clean information hierarchy, intuitive navigation, and responsive layouts that feel natural on every screen.",
    icon: Layout,
  },
  {
    number: "03",
    tag: "Build",
    title: "Develop",
    description:
      "Translate designs into maintainable frontend components, solid backend logic, and reliable API integrations.",
    icon: Code2,
  },
  {
    number: "04",
    tag: "Improve",
    title: "Refine",
    description:
      "Test real user journeys across devices, fix edge cases, optimize load performance, and polish every interaction.",
    icon: Sparkles,
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#071426] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="grid-paper-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#005a9c]/20 blur-3xl"
      />

      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Sticky Summary */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#38bdf8]" />
              <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                02 / Approach
              </p>
            </div>

            <h2 className="display-font text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              How I turn ideas into{" "}
              <span className="text-[#38bdf8]">dependable products.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-7 text-slate-300/80">
              Great software starts with understanding the problem. I combine
              clean interface engineering, pragmatic backend architecture, and
              maintainable code to ship web applications that perform in
              production.
            </p>

            {/* Engineering Principle */}
            <div className="pro-card-dark-static mt-8 rounded-2xl p-6">
              <p className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">
                Core Principle
              </p>
              <p className="mt-2 text-base font-bold text-white">
                Build with clarity, not unnecessary complexity.
              </p>
              <p className="mt-1.5 text-sm leading-6 text-slate-300/80">
                Every component, query, and layout choice should serve usability
                and long-term maintainability.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/project"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0284c7] to-[#005a9c] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(2,132,199,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(56,189,248,0.45)]"
              >
                Explore my work
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* Right Process Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {steps.map(({ number, tag, title, description, icon: Icon }) => (
              <article key={number} className="pro-card-dark group rounded-2xl p-6">
                <div className="flex items-start gap-4 sm:gap-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/25 bg-[#005a9c]/25 text-[#7dd3fc] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
                    <Icon size={19} strokeWidth={1.85} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="mono-font text-xs font-semibold text-slate-400">
                        {number}
                      </span>
                      <h3 className="text-lg font-bold text-white">{title}</h3>
                      <span className="mono-font rounded-full border border-[#38bdf8]/25 bg-[#005a9c]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#7dd3fc]">
                        {tag}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-6 text-slate-300/80">
                      {description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
