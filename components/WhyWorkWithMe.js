import { Check } from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Responsive-first",
    text: "Interfaces engineered to feel intentional across mobile, tablet, laptop, and desktop viewports.",
  },
  {
    number: "02",
    title: "Clean architecture",
    text: "Reusable components and readable backend modules designed for straightforward maintenance and scaling.",
  },
  {
    number: "03",
    title: "Business-focused",
    text: "Pragmatic UI and engineering choices aligned with user workflows and measurable product goals.",
  },
  {
    number: "04",
    title: "Seamless API integration",
    text: "Frontend experiences reliably wired to server-side logic, databases, and external services.",
  },
  {
    number: "05",
    title: "CMS & e-commerce",
    text: "Hands-on experience customizing WordPress, Magento 2, Hyvä themes, and Shopify storefronts.",
  },
  {
    number: "06",
    title: "Performance-minded",
    text: "Lightweight implementations focused on fast load times, accessibility, and clean SEO structure.",
  },
];

export default function WhyWorkWithMe() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003c6b] via-[#005a9c] to-[#08254a] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="grid-paper-dark pointer-events-none absolute inset-0 opacity-45"
      />

      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#7dd3fc]" />
              <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#bae6fd]">
                07 / Why work with me
              </p>
            </div>
          </div>

          <h2 className="display-font text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Good design gets attention.{" "}
            <span className="text-[#bae6fd]">
              Solid engineering makes it last.
            </span>
          </h2>
        </div>

        {/* Benefits Grid with Glass Top-Bordered Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => (
            <article
              key={item.number}
              className="group rounded-2xl border border-white/15 border-t-4 border-t-[#7dd3fc] bg-white/[0.08] p-6 shadow-[0_16px_38px_-14px_rgba(4,18,38,0.5)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.13] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="mono-font text-xs font-bold text-[#bae6fd]">
                  /{item.number}
                </span>

                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-[#bae6fd] transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#005a9c]">
                  <Check size={15} strokeWidth={2.25} />
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold tracking-tight text-white">
                {item.title}
              </h3>

              <p className="mt-2.5 text-sm leading-6 text-sky-100/80">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
