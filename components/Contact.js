"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import ThankYouModal from "@/components/ThankYouModal";
import { CONTACT_EMAIL, buildWhatsAppUrl } from "@/lib/contact";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatus("");

    const { name, email, subject, message } = formData;
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          inquiryType: "Portfolio Inquiry",
          timeline: "Flexible",
          source: "Home Page (#contact)",
        }),
      });

      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      setStatus("success");
      setSubmittedInfo({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        inquiryType: "Portfolio Inquiry",
        timeline: "Flexible",
        autoReplySent: Boolean(data?.autoReplySent),
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      const mailtoLink =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        )}`;
      window.location.href = mailtoLink;
    } finally {
      setIsSending(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#1d3a5f] bg-[#071426]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#38bdf8] focus:ring-2 focus:ring-[#38bdf8]/20";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#071426] py-16 text-white sm:py-20"
    >
      <div
        aria-hidden="true"
        className="grid-paper-dark pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="container-page relative">
        {/* Heading */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 rounded-full bg-[#38bdf8]" />
            <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
              07 / Let&apos;s connect
            </p>
            <span className="h-[2px] w-8 rounded-full bg-[#38bdf8]" />
          </div>

          <h2 className="display-font text-3xl font-bold leading-tight sm:text-5xl">
            Ready to build or{" "}
            <span className="text-[#38bdf8]">hire an engineer?</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Contact Details */}
          <div className="pro-card-dark-static flex flex-col rounded-2xl p-6 sm:p-8">
            <p className="mono-font text-xs font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">
              Direct Channels
            </p>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">
              Reach out anytime.
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300/80">
              Open to full-time engineering roles, custom web builds, and
              long-term freelance retainers. Typical reply within 24 hours.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 transition-colors hover:border-emerald-400/70 hover:bg-emerald-500/15"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-500/20 text-emerald-300 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                  <WhatsAppIcon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-xs text-emerald-300">
                    <span>WhatsApp</span>
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-200">
                      Fastest Reply
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-white">
                    Chat directly or request a 15-min call
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex items-center gap-4 rounded-xl border border-[#1d3a5f] bg-[#071426]/75 p-4 transition-colors hover:border-[#38bdf8]/50"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#005a9c]/35 text-[#7dd3fc]">
                  <Mail size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-slate-400">Email</span>
                  <span className="mt-0.5 block truncate text-sm font-medium text-white">
                    {CONTACT_EMAIL}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-colors group-hover:text-[#38bdf8]"
                />
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-[#1d3a5f] bg-[#071426]/75 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#005a9c]/35 text-[#7dd3fc]">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Lucknow, Uttar Pradesh, India
                  </p>
                </div>
              </div>

              <a
                href="https://www.linkedin.com/in/rajat-mishra-6a0822255/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-[#1d3a5f] bg-[#071426]/75 p-4 transition-colors hover:border-[#38bdf8]/50"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#005a9c]/35 text-[#7dd3fc]">
                  <Linkedin size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Connect with me
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-colors group-hover:text-[#38bdf8]"
                />
              </a>

              <a
                href="https://github.com/1mishrarajat"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-[#1d3a5f] bg-[#071426]/75 p-4 transition-colors hover:border-[#38bdf8]/50"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#005a9c]/35 text-[#7dd3fc]">
                  <Github size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-400">GitHub</p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    Explore my code
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-colors group-hover:text-[#38bdf8]"
                />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="pro-card-dark-static rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <p className="mono-font text-xs font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]">
                Send a message
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
                Send a quick project or hiring note.
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Your name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Email address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job opportunity or project inquiry"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Your message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your goals, timeline, and project requirements..."
                  rows={5}
                  required
                  className={`${inputClass} resize-y leading-6`}
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>
              )}

              {status === "success" && (
                <p role="status" className="text-sm font-medium text-emerald-400">
                  Your message has been sent successfully!
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSending}
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0284c7] to-[#005a9c] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(2,132,199,0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(56,189,248,0.45)] disabled:opacity-60 sm:w-auto"
                >
                  <Send size={15} />
                  {isSending ? "Sending..." : "Send message"}
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    formData.message.trim()
                      ? `Hi Rajat, ${formData.subject.trim() ? `[${formData.subject.trim()}] ` : ""}${formData.message.trim()}`
                      : undefined
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 py-3.5 text-sm font-semibold text-emerald-200 transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-500 hover:text-white sm:w-auto"
                >
                  <WhatsAppIcon size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
      <ThankYouModal
        submission={submittedInfo}
        onClose={() => setSubmittedInfo(null)}
      />
    </section>
  );
}
