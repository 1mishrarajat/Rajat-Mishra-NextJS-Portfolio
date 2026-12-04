
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Rajat Mishra | Full Stack Developer in Lucknow",
  description:
    "Learn about Rajat Mishra, a Full Stack Developer in Lucknow, India. Explore his experience, skills and projects in React.js, Next.js, PHP, Laravel, CodeIgniter, MySQL and modern web development.",
  keywords: [
    "Rajat Mishra",
    "Rajat Mishra Full Stack Developer",
    "Full Stack Developer in Lucknow",
    "Web Developer in Lucknow",
    "React Developer in Lucknow",
    "Next.js Developer in Lucknow",
    "Web Development Gomti Nagar",
    "Web Developer Vibhuti Khand",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Rajat Mishra | Full Stack Developer in Lucknow",
    description:
      "Discover Rajat Mishra's development experience, technical skills and projects.",
    url: "https://rajat-mishra-portfolio.vercel.app/about",
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const projects = [

  {
    "name": "Hillside Family Medicine",
    "image": "/images/projects/hillside-family-medicine-site.webp",
    "type": "Healthcare website",
    "description": "A responsive clinic website presenting primary care, wellness services, patient resources, and appointment requests.",
    "technologies": "WordPress · PHP · JavaScript",
    "links": [
      {
        "label": "Visit website",
        "href": "https://hillsidefamilymedicine.org/"
      }
    ]
  },
  {
    "name": "FreelanceMart Ecommerce Marketplace",
    "image": "/images/projects/freelancemart-showcase.webp",
    "type": "Ecommerce marketplace",
    "description": "A multi-category marketplace connecting shoppers with products, services, and freelance professionals.",
    "technologies": "Next.js · React.js · Tailwind CSS · API integration",
    "links": [
      {
        "label": "Visit website",
        "href": "https://freelancemart-ecommerce.vercel.app/"
      }
    ]
  },
  {
    "name": "Paudhshala",
    "image": "/images/projects/paudhshala-showcase.webp",
    "type": "Plant ecommerce store",
    "description": "An online plant and gardening store with category browsing, product listings, and a responsive shopping experience.",
    "technologies": "Magento 2 · Hyvä · Tailwind CSS",
    "links": [
      {
        "label": "Visit website",
        "href": "https://paudhshala.com/"
      }
    ]
  }
];

const principles = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start with clear requirements and focus on what the user actually needs.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Build with intention",
    description:
      "Create responsive interfaces and dependable functionality with maintainable code.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Refine every detail",
    description:
      "Improve usability, consistency, and performance to deliver a polished result.",
    icon: "✳",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FCF8F3] pt-[76px] text-[#20201E]">

        {/* INTRODUCTION */}
        <section className="relative overflow-hidden py-12">
          <div className="container-page relative">
            <div className="grid items-center gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-20">

              {/* PROFILE IMAGE */}
              <div className="relative mx-auto w-full lg:mx-0">
                <div className="absolute -left-3 -top-3 h-24 w-24 rounded-tl-[28px] border-l border-t border-[#B65C3A]/60 sm:-left-5 sm:-top-5 sm:h-32 sm:w-32" />

                <div className="relative overflow-hidden rounded-[28px] border border-[#E6D8CC] bg-[#F0E5DA] shadow-[0_24px_65px_rgba(60,40,25,0.10)]">
                  <Image
                    src="/images/rajat-mishra.jpg"
                    alt="Rajat Mishra, Full Stack Developer based in Lucknow, India"
                    width={1024}
                    height={1536}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="block h-auto max-h-[570px] w-full object-contain"
                  />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#241B16]/10 to-transparent" />
                </div>

                {/* EXPERIENCE BADGE */}
                <div className="absolute -bottom-6 right-3 rounded-2xl border border-[#E9DDD2] bg-[#FCF8F3] p-4 shadow-[0_12px_35px_rgba(40,30,20,0.09)] sm:-right-5 sm:p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0DFD3]">
                      <span className="display-font text-xl text-[#A65A3C]">
                        2+
                      </span>
                    </div>

                    <div>
                      <p className="text-base font-semibold text-[#20201E]">
                        Years of experience
                      </p>
                      <p className="mt-1 text-sm text-[#81766D]">
                        Learning. Building. Improving.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-3 -left-3 -z-10 h-24 w-24 rounded-bl-[28px] border-b border-l border-[#B65C3A]/40 sm:-bottom-5 sm:-left-5 sm:h-32 sm:w-32" />
              </div>

              {/* ABOUT CONTENT */}
              <div className="pt-2 lg:pt-0">
                <div className="inline-flex items-center gap-3 rounded-full border border-[#E6D5C8] bg-white/70 px-4 py-2.5 shadow-[0_4px_18px_rgba(70,45,25,0.04)] backdrop-blur-sm">
                  <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-[#B65C3A]/30" />
                    <span className="relative h-2 w-2 rounded-full bg-[#B65C3A]" />
                  </span>

                  <span className="text-sm font-semibold tracking-[0.02em] text-[#51443B]">
                    Full Stack Web Developer
                  </span>
                </div>

                <h1 className="display-font mt-7 text-[1.9rem] leading-tight tracking-[-0.045em] sm:text-4xl lg:text-[3rem]">
  Full Stack Developer
  <span className="mt-2 block font-serif font-normal italic text-[#B65C3A]">
    in Lucknow, India
  </span>
</h1>

                <p className="mt-7 max-w-xl text-justify text-[15px] leading-8 text-[#655D56] sm:text-base sm:leading-9">
                  I&apos;m Rajat Mishra, a Full Stack Developer based in
                  Lucknow, India, with 2 years of professional experience
                  creating responsive websites and web applications. I
                  specialize in building modern digital solutions using
                  React.js, Next.js, JavaScript, PHP, Laravel, CodeIgniter 4,
                  and MySQL.
                </p>

                <p className="mt-4 max-w-xl text-justify text-[15px] leading-7 text-[#81766D] sm:leading-8">
                  I work remotely with businesses and clients across Lucknow,
                  including Gomti Nagar and Vibhuti Khand. My focus is on clean
                  code, intuitive user experiences, reliable functionality,
                  and scalable web applications that solve real business
                  problems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MY APPROACH */}
        <section className="relative overflow-hidden border-y border-[#E9DED4] bg-[#F5EDE5] py-12">
          <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#E8D2C2]/40 blur-3xl" />

          <div className="container-page relative">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-[#B65C3A]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A65A3C]">
                    My approach
                  </p>
                </div>

                <h2 className="display-font mt-5 max-w-xl text-3xl leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
                  Good development starts with
                  <span className="font-serif font-normal italic text-[#B65C3A]">
                    {" "}the right thinking.
                  </span>
                </h2>
              </div>

              <div className="lg:pb-1">
                <p className="max-w-xl text-[15px] leading-8 text-[#68615B] sm:text-base">
                  I believe a great website is more than a collection of
                  features. It should solve a real problem, feel intuitive to
                  use, and work reliably across devices. That is the thinking
                  I bring to every project, from the first idea to the final
                  implementation.
                </p>
              </div>
            </div>

            {/* HIGHLIGHT */}
            <div className="mt-10 rounded-2xl border border-[#E5D6C9] bg-[#FCF8F3] p-6 sm:mt-12 sm:p-9 lg:p-10">
              <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start sm:gap-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0DFD3] text-xl text-[#A65A3C]">
                  ✳
                </div>

                <div>
                  <p className="display-font text-xl leading-relaxed sm:text-2xl">
                    Thoughtful design. Clean code.
                    <span className="font-serif italic text-[#B65C3A]">
                      {" "}Meaningful results.
                    </span>
                  </p>

                  <p className="mt-3 max-w-3xl text-sm leading-7 text-[#766C64] sm:text-base">
                    Whether I am building a responsive interface, connecting
                    an API, or customizing an e-commerce platform, my goal is
                    to make every part work together as one cohesive digital
                    experience.
                  </p>
                </div>
              </div>
            </div>

            {/* CORE PRINCIPLES */}
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {principles.map((item) => (
                <article
                  key={item.number}
                  className="group rounded-2xl border border-[#E6D9CE] bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#CFA38E] hover:bg-white hover:shadow-[0_16px_40px_rgba(55,35,20,0.06)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#B65C3A]">
                      {item.number}
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4E8DE] text-xl text-[#A65A3C] transition-colors group-hover:bg-[#B65C3A] group-hover:text-white">
                      {item.icon}
                    </span>
                  </div>

                  <h3 className="display-font mt-6 text-xl tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#766C64]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="relative overflow-hidden py-12">
          <div className="pointer-events-none absolute -right-40 top-32 h-80 w-80 rounded-full bg-[#EEDDD0]/35 blur-3xl" />

          <div className="container-page relative">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-9 bg-[#B65C3A]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A65A3C]">
                    Selected work
                  </p>
                </div>

                <h2 className="display-font mt-5 text-3xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Ideas into
                  <span className="font-serif font-normal italic text-[#B65C3A]">
                    {" "}real products.
                  </span>
                </h2>
              </div>

              <a
                href="/project"
                className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-[#DCCFC3] bg-white/60 px-5 py-3 text-sm font-semibold text-[#292521] transition-all duration-300 hover:border-[#B65C3A] hover:bg-[#B65C3A] hover:text-white"
              >
                Explore all projects
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>

            {/* PROJECT CARDS */}
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className="group relative flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#E6D9CE] bg-[#FFFCF8] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#CFA38E] hover:shadow-[0_22px_55px_rgba(55,35,20,0.09)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E8DCD1] bg-[#F4EEE8]">
                    <Image
                      src={project.image}
                      alt={`${project.name} responsive website showcase`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      quality={85}
                      className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A65A3C]">
                      {project.type}
                    </span>

                    <h3 className="display-font text-2xl leading-tight tracking-tight text-[#28221E]">
                      {project.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#71675F]">
                      {project.description}
                    </p>

                    <div className="mt-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A65A3C]">
                        Built with
                      </p>

                      <p className="mt-2 text-xs leading-6 text-[#766C64]">
                        {project.technologies}
                      </p>
                    </div>

                    <div className="mt-auto mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#E9DED4] pt-5">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-2 text-sm font-semibold text-[#A65A3C] transition-colors hover:text-[#20201E]"
                        >
                          {link.label}
                          <span className="transition-transform duration-200 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      ))}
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
