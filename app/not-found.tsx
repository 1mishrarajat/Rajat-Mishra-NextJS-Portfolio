import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Home,
  Layers,
  Mail,
  Terminal,
} from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "404 – Page Not Found | Rajat Mishra",
  },
  description:
    "The page you requested could not be found. Explore Rajat Mishra's full stack engineering projects, services, and contact information.",
  robots: {
    index: false,
    follow: true,
  },
};

const quickRoutes = [
  {
    label: "Home",
    href: "/",
    detail: "Portfolio & featured builds",
    icon: Home,
  },
  {
    label: "Projects",
    href: "/project",
    detail: "16+ live apps & websites",
    icon: Layers,
  },
  {
    label: "Services",
    href: "/services",
    detail: "Web apps, APIs & CMS",
    icon: Briefcase,
  },
  {
    label: "Contact",
    href: "/contact",
    detail: "Start a project or role chat",
    icon: Mail,
  },
];

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="hero-glow relative isolate flex min-h-[calc(100vh-88px)] items-center overflow-hidden bg-[#f3f6fa] pt-[76px] text-[#071426]">
        <div
          aria-hidden="true"
          className="grid-paper pointer-events-none absolute inset-0 -z-10 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />

        <section className="w-full py-12 sm:py-16 lg:py-20">
          <div className="container-page">
            <div className="grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-12">
              {/* LEFT: EDITORIAL 404 MESSAGE & PRIMARY ACTIONS */}
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                  <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                    Error 404 · Route Not Found
                  </p>
                </div>

                <h1 className="display-font mt-5 text-4xl font-bold leading-[1.08] text-[#071426] sm:text-5xl lg:text-[3.4rem]">
                  This page stepped{" "}
                  <span className="bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                    off the route.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-7 text-[#43556b] sm:text-[17px]">
                  The link you followed may have been moved, renamed, or mistyped.
                  Head back to the homepage or jump straight into live projects,
                  services, or contact.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(0,90,156,0.6)]"
                  >
                    <ArrowLeft size={15} />
                    Back to Home
                  </Link>

                  <Link
                    href="/project"
                    className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-6 py-3 text-sm font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                  >
                    Explore Projects
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>

              {/* RIGHT: SIGNATURE CURVED-TOP SAPPHIRE CARD + QUICK ROUTES */}
              <div className="pro-card-static overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-[#dce5f0] bg-[#f8fafd] px-4 py-2.5">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#005a9c]/35" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#005a9c]/25" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#005a9c]/15" />
                  </div>
                  <div className="flex items-center gap-2">
                    <Terminal size={13} className="text-[#005a9c]" />
                    <span className="mono-font text-[11px] font-medium text-[#43556b]">
                      route-resolver · status 404
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5">
                  {/* Dark Ocean Diagnostic Panel */}
                  <div className="relative overflow-hidden rounded-xl border border-[#122b49] bg-[#071426] p-5 text-white sm:p-6">
                    <div
                      aria-hidden="true"
                      className="grid-paper-dark pointer-events-none absolute inset-0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#0284c7]/25 blur-2xl"
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="display-font bg-gradient-to-r from-white via-[#bae6fd] to-[#38bdf8] bg-clip-text text-5xl font-bold leading-none tracking-tight text-transparent sm:text-6xl">
                          404
                        </span>
                        <span className="mono-font inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7dd3fc]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                          Not Found
                        </span>
                      </div>

                      <div className="mono-font mt-5 space-y-1.5 rounded-lg border border-white/10 bg-[#040c18]/80 px-3.5 py-3 text-xs leading-relaxed text-slate-200">
                        <p>
                          <span className="text-[#38bdf8]">$</span> lookup{" "}
                          <span className="text-white">requested_pathname</span>
                        </p>
                        <p className="text-amber-300">
                          404 No active route matched in portfolio index.
                        </p>
                        <p className="text-emerald-300">
                          Ready: choose a verified destination below.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Verified Navigation Tiles */}
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {quickRoutes.map((route) => {
                      const Icon = route.icon;
                      return (
                        <Link
                          key={route.href}
                          href={route.href}
                          className="group flex items-start justify-between gap-2.5 rounded-xl border border-[#dce5f0] bg-[#f8fbff] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005a9c]/45 hover:bg-white hover:shadow-[0_10px_24px_-10px_rgba(0,90,156,0.2)]"
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#cfe0f0] bg-white text-[#005a9c] transition-colors group-hover:bg-[#005a9c] group-hover:text-white">
                              <Icon size={15} />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#071426]">
                                {route.label}
                              </p>
                              <p className="mt-0.5 truncate text-[11px] text-[#556982]">
                                {route.detail}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            size={14}
                            className="mt-0.5 shrink-0 text-[#64748b] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#005a9c]"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
