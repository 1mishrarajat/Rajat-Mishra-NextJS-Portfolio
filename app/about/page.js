import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { ArrowUpRight, Compass, Layers, ShieldCheck } from "lucide-react";
import { projects } from "@/lib/projects";
import { buildAlternates, buildUrl, getAboutSchema } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "About Rajat Mishra | Full Stack Expert in Lucknow",
  },
  description:
    "Full Stack Developer & Expert in Lucknow with 2+ years building React, Next.js, PHP, Laravel & MySQL web apps.",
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
      "Full Stack Developer & Expert in Lucknow with 2+ years building React, Next.js, PHP, Laravel & MySQL web apps.",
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

const featuredProjects = projects.filter((p) => p.featuredOnAbout);

const principles = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start with clear requirements and focus on what the end user and business actually need.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "Deliver responsive interfaces and reliable server-side systems with clean, maintainable code.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Refine every detail",
    description:
      "Verify edge cases, accessibility, and load performance so the final product holds up in production.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getAboutSchema()} />
      <Navbar />

      <main className="overflow-hidden bg-[#f3f6fa] pt-[76px] text-[#071426]">
        {/* INTRODUCTION */}
        <section className="hero-glow py-14 sm:py-16">
          <div className="container-page">
            <div className="grid items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
              {/* PROFILE IMAGE */}
              <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
                <div className="pro-card-static overflow-hidden rounded-2xl p-2">
                  <div className="overflow-hidden rounded-xl bg-[#edf4fa]">
                    <Image
                      src="/images/rajat-mishra.jpg"
                      alt="Rajat Mishra, Full Stack Developer based in Lucknow, India"
                      width={1024}
                      height={1536}
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="block h-auto max-h-[540px] w-full object-cover"
                    />
                  </div>
                </div>

                {/* EXPERIENCE BADGE */}
                <div className="pro-card-static mt-4 flex items-center gap-4 rounded-2xl p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-lg font-bold text-[#005a9c]">
                    2+
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#071426]">
                      Years of experience
                    </p>
                    <p className="mt-0.5 text-xs text-[#64748b]">
                      Shipping frontend, backend &amp; e-commerce systems
                    </p>
                  </div>
                </div>
              </div>

              {/* ABOUT CONTENT */}
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c8ddf0] bg-white px-3.5 py-2 shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.14em] text-[#004478]">
                    Full Stack Web Developer
                  </span>
                </div>

                <h1 className="display-font mt-6 text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-5xl">
                  Full Stack Developer{" "}
                  <span className="block bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                    in Lucknow, India
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-8 text-[#43556b]">
                  I&apos;m Rajat Mishra, a Full Stack Developer based in Lucknow,
                  India, with 2 years of professional experience building
                  responsive websites and web applications. I work across
                  React.js, Next.js, JavaScript, PHP, Laravel, CodeIgniter 4,
                  and MySQL.
                </p>

                <p className="mt-4 max-w-xl text-base leading-8 text-[#43556b]">
                  I collaborate remotely and locally with businesses across
                  Lucknow, including Gomti Nagar and Vibhuti Khand. My focus is
                  clean architecture, intuitive user experiences, and scalable
                  software that solves real business problems.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/project"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(0,90,156,0.6)]"
                  >
                    View projects
                    <ArrowUpRight size={15} />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-6 py-3 text-sm font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                  >
                    Get in touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MY APPROACH */}
        <section className="border-y border-[#dce5f0] bg-white py-14 sm:py-16">
          <div className="container-page">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    My approach
                  </p>
                </div>

                <h2 className="display-font mt-4 max-w-xl text-3xl font-bold leading-tight text-[#071426] sm:text-4xl">
                  Good engineering starts with{" "}
                  <span className="text-[#005a9c]">clear thinking.</span>
                </h2>
              </div>

              <div>
                <p className="max-w-xl text-base leading-7 text-[#43556b]">
                  A reliable website is more than a collection of features. It
                  should solve a concrete problem, feel intuitive to navigate,
                  and stay stable across devices from initial concept to
                  production deployment.
                </p>
              </div>
            </div>

            {/* CORE PRINCIPLES */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {principles.map(({ number, title, description, icon: Icon }) => (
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

        {/* SELECTED WORK */}
        <section className="py-14 sm:py-16">
          <div className="container-page">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Selected work
                  </p>
                </div>

                <h2 className="display-font mt-4 text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-5xl">
                  Ideas turned into{" "}
                  <span className="text-[#005a9c]">live products.</span>
                </h2>
              </div>

              <Link
                href="/project"
                className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-5 py-3 text-sm font-semibold text-[#071426] shadow-xs transition-colors hover:border-[#005a9c] hover:bg-[#005a9c] hover:text-white"
              >
                Explore all {projects.length} projects
                <ArrowUpRight size={15} />
              </Link>
            </div>

            {/* PROJECT CARDS */}
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project) => (
                <article
                  key={project.title}
                  className="pro-card group flex min-w-0 flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#dce5f0] bg-[#edf4fa]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      quality={86}
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <span className="mono-font mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#005a9c]">
                      {project.type || project.category}
                    </span>

                    <h3 className="text-xl font-bold leading-snug tracking-tight text-[#071426]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-6 text-[#43556b]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#d6e4f2] bg-[#f3f6fa] px-2.5 py-1 text-[11px] font-semibold text-[#004478]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-5">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-between border-t border-[#e8eff7] pt-4 text-sm font-semibold text-[#071426] transition-colors hover:text-[#005a9c]"
                      >
                        <span>Visit live website</span>
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
