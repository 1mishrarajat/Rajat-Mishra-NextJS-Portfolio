const categories = [
  {
    number: "01",
    title: "UI Frameworks & Styling",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap 5",
    ],
  },
  {
    number: "02",
    title: "Server-Side & APIs",
    technologies: ["PHP", "CodeIgniter 4", "Symfony", "REST APIs"],
  },
  {
    number: "03",
    title: "Commerce & Publishing Platforms",
    technologies: ["WordPress", "WooCommerce", "Magento 2", "Hyvä Theme", "Shopify"],
  },
  {
    number: "04",
    title: "Database Management",
    technologies: ["MySQL", "Query Optimization", "Schema Design"],
  },
  {
    number: "05",
    title: "Developer Tooling",
    technologies: ["Git", "GitHub", "Postman", "Chrome DevTools"],
  },
  {
    number: "06",
    title: "Hosting & Deployment",
    technologies: ["Vercel", "Hostinger", "MilesWeb", "Linux / cPanel"],
  },
];

export default function TechStack() {
  return (
    <section
      id="skills"
      className="border-y border-[#dce5f0] bg-white py-16 sm:py-20"
    >
      <div className="container-page">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
              <span className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                04 / Technology Stack
              </span>
            </div>

            <h2 className="display-font text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-5xl">
              Technologies I <span className="text-[#005a9c]">work with.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#43556b] sm:text-base">
            Production-tested tools across frontend frameworks, server-side PHP
            ecosystems, relational databases, and commerce platforms.
          </p>
        </div>

        {/* Technology Categories */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((item) => (
            <article
              key={item.number}
              className="pro-card group flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <span className="mono-font rounded-lg bg-[#edf4fa] px-2.5 py-1 text-xs font-bold text-[#005a9c]">
                  {item.number}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#c8ddf0] transition-colors group-hover:bg-[#005a9c]" />
              </div>

              <h3 className="mt-4 text-lg font-bold tracking-tight text-[#071426]">
                {item.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#d6e4f2] bg-[#f3f6fa] px-3 py-1.5 text-xs font-semibold text-[#33465c] transition-colors group-hover:border-[#b7cfe6] group-hover:text-[#004478]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
