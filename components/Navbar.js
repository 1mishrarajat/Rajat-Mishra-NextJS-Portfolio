"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/project" },
  { label: "Experience", href: "/experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/blog") return pathname?.startsWith("/blog");
    if (href === "/project") return pathname === "/project" || pathname === "/projects";
    return pathname === href;
  };

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#dce5f0] bg-white/90 shadow-[0_4px_24px_-12px_rgba(0,90,156,0.12)] backdrop-blur-xl">
      <div className="container-page relative flex h-[76px] items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Rajat Mishra - Home"
          className="group z-10 flex shrink-0 items-center gap-3"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#005a9c] to-[#003b6b] text-xs font-bold tracking-wider text-white shadow-[0_6px_16px_-4px_rgba(0,90,156,0.45)] transition-transform duration-300 group-hover:scale-105">
            RM
          </span>

          <div className="hidden sm:block">
            <span className="block text-sm font-bold tracking-tight text-[#071426]">
              Rajat Mishra
            </span>
            <span className="mono-font block text-[10px] font-medium uppercase tracking-[0.14em] text-[#005a9c]">
              Full Stack Dev
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-[#dce5f0] bg-[#f3f6fa]/90 p-1 text-sm font-medium md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full px-4 py-1.5 transition-all duration-200 ${
                  active
                    ? "bg-[#005a9c] font-semibold text-white shadow-[0_4px_12px_-3px_rgba(0,90,156,0.45)]"
                    : "text-[#43556b] hover:text-[#005a9c]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(0,90,156,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(0,90,156,0.6)]"
          >
            Let&apos;s talk
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Mobile Status Pill */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-3 py-1.5 text-xs font-semibold text-[#004478]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            Available
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#dce5f0] bg-white text-[#071426] transition-colors hover:bg-[#f3f6fa]"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-[#dce5f0] bg-white/95 px-5 py-5 backdrop-blur-xl md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="container-page flex flex-col gap-1.5 text-base"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 font-medium transition-colors ${
                    active
                      ? "bg-[#edf4fa] font-semibold text-[#005a9c]"
                      : "text-[#43556b] hover:bg-[#f3f6fa] hover:text-[#071426]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-5 py-3 text-sm font-semibold text-white shadow-md"
            >
              Let&apos;s talk
              <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
