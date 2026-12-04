import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t-4 border-t-[#005a9c] bg-white px-5 text-[#071426] shadow-[0_-8px_30px_-15px_rgba(0,90,156,0.1)]">
      <div className="container-page pb-20 pt-8 lg:py-8">
        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row lg:pr-28">
          {/* Brand & Copyright */}
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#005a9c] to-[#003b6b] text-[11px] font-bold text-white shadow-sm">
              RM
            </span>
            <div>
              <p className="text-sm font-bold text-[#071426]">
                © {new Date().getFullYear()} Rajat Mishra
              </p>
              <p className="text-xs text-[#64748b]">
                Full Stack Developer · Lucknow, India
              </p>
            </div>
          </div>

          {/* Quick links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#43556b]"
          >
            <Link href="/" className="transition-colors hover:text-[#005a9c]">
              Home
            </Link>
            <Link href="/about" className="transition-colors hover:text-[#005a9c]">
              About
            </Link>
            <Link href="/project" className="transition-colors hover:text-[#005a9c]">
              Projects
            </Link>
            <Link href="/services" className="transition-colors hover:text-[#005a9c]">
              Services
            </Link>
            <Link href="/experience" className="transition-colors hover:text-[#005a9c]">
              Experience
            </Link>
            <Link href="/blog" className="transition-colors hover:text-[#005a9c]">
              Blog
            </Link>
            <Link href="/contact" className="transition-colors hover:text-[#005a9c]">
              Contact
            </Link>
          </nav>

          {/* Availability & Direct Reach Out */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-[#f3f6fa] px-4 py-2 text-xs font-semibold text-[#071426] transition-all hover:-translate-y-0.5 hover:border-[#005a9c] hover:bg-white hover:text-[#005a9c]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            Open for Projects &amp; Hiring
            <ArrowUpRight size={13} className="text-[#005a9c]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
