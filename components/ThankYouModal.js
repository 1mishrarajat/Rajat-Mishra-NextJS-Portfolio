"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, Mail, X } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/contact";

export default function ThankYouModal({ submission, onClose }) {
  useEffect(() => {
    if (!submission) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [submission, onClose]);

  if (!submission) return null;

  const firstName = submission.name?.trim().split(/\s+/)[0] || "there";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071426]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-[#c8ddf0] border-t-4 border-t-[#005a9c] bg-white text-[#071426] shadow-[0_30px_70px_-15px_rgba(7,20,38,0.55)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation popup"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-[#dce5f0] bg-[#f3f6fa] text-[#43556b] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
        >
          <X size={17} />
        </button>

        {/* Top Confirmation Banner */}
        <div className="bg-gradient-to-br from-[#071426] via-[#0c2340] to-[#005a9c] px-6 pb-6 pt-7 text-white sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200">
            <CheckCircle2 size={14} className="text-emerald-300" />
            Inquiry Delivered
          </div>

          <h2
            id="thank-you-modal-title"
            className="display-font mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Thank you, {firstName}!
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-300">
            {submission.autoReplySent
              ? `Your message has been delivered to Rajat Mishra, and a thank-you confirmation email has been sent to ${submission.email}.`
              : "Your message has been delivered directly to Rajat Mishra."}
          </p>
        </div>

        {/* Summary & Next Steps */}
        <div className="space-y-5 p-6 sm:px-8 sm:py-7">
          <div className="rounded-2xl border border-[#d6e4f2] bg-[#f8fbff] p-4">
            <p className="mono-font text-[10px] font-semibold uppercase tracking-[0.16em] text-[#005a9c]">
              Submitted Summary
            </p>
            <p className="mt-2 text-sm font-bold text-[#071426]">
              {submission.subject}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#43556b]">
              {submission.inquiryType && (
                <span className="rounded-md border border-[#c8ddf0] bg-white px-2.5 py-0.5 font-semibold text-[#004478]">
                  {submission.inquiryType}
                </span>
              )}
              {submission.timeline && (
                <span className="rounded-md border border-[#dce5f0] bg-white px-2.5 py-0.5 font-medium">
                  {submission.timeline}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#e4ecf5] bg-white p-3.5 text-xs leading-5 text-[#43556b]">
            <Clock size={16} className="mt-0.5 shrink-0 text-[#005a9c]" />
            <div>
              <p className="font-bold text-[#071426]">What happens next?</p>
              <p className="mt-0.5">
                I review project inquiries personally and usually respond within
                24 hours. Need a quicker reply? Connect on WhatsApp below.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={buildWhatsAppUrl(
                `Hi Rajat, I just submitted an inquiry (${submission.subject}) from ${submission.email}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#16a34a] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#15803d]"
            >
              <WhatsAppIcon size={16} />
              Chat on WhatsApp
            </a>

            <Link
              href="/project"
              onClick={onClose}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-5 py-2.5 text-sm font-semibold text-[#004478] transition-colors hover:border-[#005a9c] hover:bg-white"
            >
              Explore Projects
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="flex items-center justify-between border-t border-[#e8eff7] pt-3 text-xs text-[#64748b]">
            <span className="inline-flex items-center gap-1.5">
              <Mail size={13} className="text-[#005a9c]" />
              Sent via {submission.email}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="font-semibold text-[#005a9c] hover:underline"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
