import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, Code2, Globe } from "lucide-react";
import { projects } from "@/lib/projects";

export default function About() {
  const stats = [
    { number: "2+", label: "Years Experience", icon: Briefcase },
    { number: "15+", label: "Technologies", icon: Code2 },
    { number: `${projects.length}+`, label: "Web Projects", icon: Globe },
  ];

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
              Full Stack Web Development.{" "}
              <span className="text-[#005a9c]">Built with purpose.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[#43556b] sm:text-[17px]">
              I&apos;m Rajat Mishra, a Full Stack Developer and Full Stack Expert
              based in Lucknow, India. I engineer responsive, scalable web
              applications using React.js, Next.js, JavaScript, PHP, Laravel,
              CodeIgniter, and MySQL—helping businesses across Gomti Nagar,
              Vibhuti Khand, and remote teams ship dependable digital products.
            </p>

            {/* Stats Bento */}
            <div className="pro-card-static mt-8 grid grid-cols-1 divide-y divide-[#e4ecf5] overflow-hidden rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {stats.map(({ number, label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 px-5 py-5 transition-colors hover:bg-[#f3f6fa] sm:justify-center lg:px-6"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c]">
                    <Icon size={19} strokeWidth={1.85} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-2xl font-bold tracking-tight text-[#071426] sm:text-3xl">
                      {number}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#64748b]">
                      {label}
                    </p>
                  </div>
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
