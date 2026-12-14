import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const pillars = [
  {
    title: "B.Tech ECE & Production Systems",
    detail:
      "Analytical systems foundation paired with hands-on delivery across React, Next.js, PHP, CodeIgniter 4, Symfony, and relational SQL schemas.",
  },
  {
    title: "Direct Local & Remote Collaboration",
    detail:
      "Partnering seamlessly with local teams across Gomti Nagar / Vibhuti Khand and distributed startups worldwide.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-y border-[#dce5f0] bg-white py-16 sm:py-20"
    >
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Profile Image */}
          <div className="relative mx-auto w-full max-w-[440px] lg:mx-0">
            <div className="pro-card-static overflow-hidden rounded-2xl p-2">
              <div className="overflow-hidden rounded-xl bg-[#edf4fa]">
                <Image
                  src="/images/rajat-mishra.jpg"
                  alt="Rajat Mishra, Full Stack Developer based in Lucknow, India"
                  width={1080}
                  height={1440}
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#f3f6fa] px-4 py-3 text-xs">
                <span className="font-bold text-[#071426]">Rajat Mishra</span>
                <span className="mono-font font-semibold text-[#005a9c]">
                  Lucknow, UP · India
                </span>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
              <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                01 / About
              </p>
            </div>

            <h2
              id="about-heading"
              className="display-font text-3xl font-bold leading-tight text-[#071426] sm:text-4xl lg:text-[2.65rem]"
            >
              Engineering software{" "}
              <span className="text-[#005a9c]">that scales cleanly.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#43556b] sm:text-[17px]">
              With a B.Tech in Electronics &amp; Communication Engineering and
              full-time production experience in Lucknow, I bridge thoughtful
              interface design with solid backend systems and structured MySQL
              databases. I collaborate directly with clients across Gomti Nagar,
              Vibhuti Khand, and remote teams worldwide to turn complex ideas
              into reliable products.
            </p>

            {/* Engineering Pillars */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="pro-card-static rounded-2xl p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-[#005a9c]"
                    />
                    <h3 className="text-sm font-bold text-[#071426]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-6 text-[#43556b] sm:text-[13px]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(0,90,156,0.58)]"
              >
                More about me
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
