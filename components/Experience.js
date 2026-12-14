import { Check, MapPin } from "lucide-react";

const experiences = [
  {
    period: "Dec 2024 — Present",
    status: "Current Role",
    isCurrent: true,
    role: "Full Stack Developer",
    company: "Risecore Technologies Pvt. Ltd.",
    location: "Lucknow, India",
    summary:
      "Owning end-to-end delivery across production web apps, editorial publishing systems, and client commerce storefronts.",
    highlights: [
      "Engineered responsive React & Next.js interfaces integrated with PHP, CodeIgniter 4, and Symfony REST APIs paired with MySQL.",
      "Customized Magento 2 storefronts with Hyvä themes and built custom WordPress / WooCommerce templates.",
      "Delivered automated workflows including PDF invoice generation, email scheduling, and visa/editorial submission portals.",
    ],
    focus: ["Next.js & React", "PHP · CodeIgniter 4", "Symfony", "Magento 2 / Hyvä"],
  },
  {
    period: "Sept – Nov 2024",
    status: "Training",
    isCurrent: false,
    role: "Full Stack Trainee",
    company: "Risecore Technologies Pvt. Ltd.",
    location: "Lucknow, India",
    summary:
      "Completed intensive full-stack engineering training grounded in MVC architecture, clean database modeling, and responsive UI delivery.",
    highlights: [
      "Built MVC web modules using PHP, CodeIgniter 4, and relational MySQL queries.",
      "Implemented semantic HTML, modern CSS, and interactive JavaScript across desktop and mobile viewports.",
    ],
    focus: ["MVC Architecture", "CodeIgniter 4", "MySQL", "Responsive UI"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-[#f3f6fa] py-16 sm:py-20">
      <div className="container-page">
        {/* Section Heading */}
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
            <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
              05 / Experience
            </p>
          </div>

          <h2 className="display-font text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-5xl">
            The journey <span className="text-[#005a9c]">so far.</span>
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          {experiences.map((exp) => (
            <article key={exp.role} className="pro-card rounded-2xl p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
                {/* Date & Marker */}
                <div className="relative flex flex-col justify-between border-b border-[#e4ecf5] pb-4 md:border-b-0 md:border-r md:pb-0 md:pr-6">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          exp.isCurrent ? "bg-emerald-600" : "bg-[#005a9c]"
                        }`}
                      />
                      <span className="mono-font text-xs font-bold text-[#071426]">
                        {exp.period}
                      </span>
                    </div>

                    <span
                      className={`mt-3 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold ${
                        exp.isCurrent
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border border-[#c8ddf0] bg-[#edf4fa] text-[#004478]"
                      }`}
                    >
                      {exp.status}
                    </span>
                  </div>
                </div>

                {/* Role Details */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold tracking-tight text-[#071426] sm:text-2xl">
                      {exp.role}
                    </h3>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748b]">
                      <MapPin size={14} className="text-[#005a9c]" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="mt-1 text-sm font-bold text-[#005a9c]">
                    {exp.company}
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#43556b]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-[#33465c]"
                      >
                        <Check
                          size={15}
                          className="mt-1 shrink-0 text-[#005a9c]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#e8eff7] pt-4">
                    {exp.focus.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#d6e4f2] bg-[#f3f6fa] px-3 py-1 text-xs font-semibold text-[#33465c]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
