import Link from "next/link";
import { ArrowUpRight, Code2, Layers3, ShoppingBag } from "lucide-react";

const services = [
  {
    no: "01",
    title: "Frontend Development",
    text: "Responsive, accessible interfaces built with React.js, Next.js, TypeScript, and Tailwind CSS.",
    tags: ["React.js", "Next.js", "Tailwind CSS"],
    icon: Code2,
  },
  {
    no: "02",
    title: "Backend & APIs",
    text: "Dependable PHP, CodeIgniter 4, and Symfony systems with structured MySQL databases and REST APIs.",
    tags: ["PHP", "CodeIgniter 4", "Symfony", "MySQL"],
    icon: Layers3,
  },
  {
    no: "03",
    title: "E-commerce & CMS",
    text: "Custom WordPress, Magento 2, Hyvä theme, and Shopify storefronts built for speed and conversion.",
    tags: ["WordPress", "Magento 2", "Hyvä"],
    icon: ShoppingBag,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f3f6fa] py-16 sm:py-20">
      <div className="container-page">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
              <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                03 / Services
              </p>
            </div>

            <h2 className="display-font text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-5xl">
              What I bring{" "}
              <span className="text-[#005a9c]">to every project.</span>
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="text-sm leading-6 text-[#43556b] sm:text-base">
              End-to-end engineering spanning clean UI architecture, backend
              APIs, and high-performing commerce platforms.
            </p>
            <Link
              href="/services"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#005a9c] transition-colors hover:text-[#004478]"
            >
              Compare deliverables &amp; FAQs
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.no}
                className="pro-card group flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="mono-font rounded-lg bg-[#edf4fa] px-2.5 py-1 text-xs font-bold text-[#005a9c]">
                    {service.no}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-colors group-hover:border-[#005a9c] group-hover:bg-[#005a9c] group-hover:text-white">
                    <Icon size={20} strokeWidth={1.85} />
                  </div>
                </div>

                <div className="mt-6 flex-1">
                  <h3 className="text-xl font-bold tracking-tight text-[#071426]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#43556b]">
                    {service.text}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#d6e4f2] bg-[#f3f6fa] px-2.5 py-1 text-xs font-semibold text-[#004478]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center justify-between border-t border-[#e8eff7] pt-4 text-sm font-semibold text-[#071426] transition-colors group-hover:text-[#005a9c]"
                >
                  <span>Explore service details</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </article>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="pro-card-static mt-8 flex flex-col justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="mono-font text-xs font-semibold uppercase tracking-[0.18em] text-[#005a9c]">
              Have a project in mind?
            </p>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#071426] sm:text-2xl">
              Let&apos;s build something practical and dependable.
            </h3>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(0,90,156,0.6)]"
          >
            Start a conversation
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
