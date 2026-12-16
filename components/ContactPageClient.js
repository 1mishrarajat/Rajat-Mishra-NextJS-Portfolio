"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import ThankYouModal from "@/components/ThankYouModal";
import { CONTACT_EMAIL, buildWhatsAppUrl } from "@/lib/contact";

const emailAddress = CONTACT_EMAIL;

const inquiryTypes = [
  "Web App",
  "E-Commerce Store",
  "Business Website",
  "Full-Time Role",
  "Consultation",
];

const timelineOptions = [
  "1–2 Weeks",
  "2–6 Weeks",
  "Ongoing / Full-Time",
  "Just Exploring",
];

const inputClass =
  "w-full rounded-xl border border-[#dce5f0] bg-[#f3f6fa]/75 px-4 py-3 text-sm text-[#071426] outline-none transition placeholder:text-[#7a8ba0] hover:border-[#b8cfe6] focus:border-[#005a9c] focus:bg-white focus:ring-4 focus:ring-[#005a9c]/10";

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const [selectedType, setSelectedType] = useState("Web App");
  const [selectedTimeline, setSelectedTimeline] = useState("2–6 Weeks");
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState(null);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (serviceParam && inquiryTypes.includes(serviceParam)) {
      setSelectedType(serviceParam);
    }
  }, [searchParams]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setEmailStatus("");

    const cleanSubject = formData.subject.trim();
    const cleanMessage = formData.message.trim();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: cleanSubject,
          message: cleanMessage,
          inquiryType: selectedType,
          timeline: selectedTimeline,
          source: "Contact Page (/contact)",
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();

      setEmailStatus("success");
      setSubmittedInfo({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: cleanSubject,
        inquiryType: selectedType,
        timeline: selectedTimeline,
        autoReplySent: Boolean(data?.autoReplySent),
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Email sending failed:", error);
      setEmailStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#f3f6fa] pt-[76px] text-[#071426]">
        {/* TOP HEADER */}
        <section className="hero-glow relative isolate border-b border-[#dce5f0] bg-white py-12 sm:py-16">
          <div
            aria-hidden="true"
            className="grid-paper pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
          />

          <div className="container-page">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-3.5 py-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
                  </span>
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.14em] text-[#004478]">
                    Available for projects &amp; roles
                  </span>
                </span>

                <span className="mono-font inline-flex items-center gap-1.5 rounded-full border border-[#dce5f0] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#43556b]">
                  <Clock size={12} className="text-[#005a9c]" />
                  Reply within 24h
                </span>
              </div>

              <h1 className="display-font mt-5 text-4xl font-bold leading-[1.06] text-[#071426] sm:text-5xl lg:text-[3.4rem]">
                Let&apos;s build your next{" "}
                <span className="bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                  web product.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#43556b] sm:text-[17px]">
                Looking to hire a Full Stack Developer &amp; Expert in Lucknow
                or launch a new website, web application, or e-commerce store?
                Share a brief note below and let&apos;s get started.
              </p>
            </div>
          </div>
        </section>

        {/* WORKSPACE: CHANNELS + INTERACTIVE FORM */}
        <section id="contact-form" className="scroll-mt-24 py-12 sm:py-16">
          <div className="container-page">
            <div className="grid items-start gap-8 lg:grid-cols-[0.84fr_1.16fr] lg:gap-12">
              {/* LEFT: Direct Channels & Process */}
              <div className="space-y-5">
                {/* Copyable Direct Email Card */}
                <div className="pro-card rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#005a9c]">
                      Direct Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-3 py-1 text-xs font-semibold text-[#004478] transition-colors hover:bg-[#005a9c] hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check size={13} className="text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={`mailto:${emailAddress}`}
                    className="group mt-3 flex items-center gap-3.5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-colors group-hover:bg-[#005a9c] group-hover:text-white">
                      <Mail size={20} />
                    </span>
                    <span className="min-w-0 flex-1 break-all text-sm font-bold text-[#071426] sm:text-base">
                      {emailAddress}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#64748b] transition-colors group-hover:text-[#005a9c]"
                    />
                  </a>
                </div>

                {/* WhatsApp Quick Chat & Call Card */}
                <div className="pro-card rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-700">
                      WhatsApp Chat
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      Fastest Reply
                    </span>
                  </div>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 flex items-center gap-3.5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-[#16a34a] group-hover:text-white">
                      <WhatsAppIcon size={20} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-[#071426] sm:text-base">
                        Start WhatsApp Chat
                      </span>
                      <span className="mt-0.5 block text-xs text-[#64748b]">
                        Quickly discuss scope, quotes &amp; timelines
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-[#64748b] transition-colors group-hover:text-emerald-700"
                    />
                  </a>

                  <div className="mt-4 border-t border-[#e8eff7] pt-3.5">
                    <a
                      href={buildWhatsAppUrl(
                        "Hi Rajat, I'd like to schedule a quick 15-min call to discuss my project."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-[#16a34a] hover:text-white"
                    >
                      <WhatsAppIcon size={14} />
                      Book 15-min Discovery Call
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="pro-card rounded-2xl p-5 sm:p-6">
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#005a9c]">
                    Location &amp; Coverage
                  </span>
                  <div className="mt-3 flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c]">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#071426] sm:text-base">
                        Lucknow, Uttar Pradesh, India
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#64748b]">
                        Serving Gomti Nagar, Vibhuti Khand &amp; remote teams
                        worldwide.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Profiles & Resume */}
                <div className="pro-card rounded-2xl p-5 sm:p-6">
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#005a9c]">
                    Connect &amp; Credentials
                  </span>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    <a
                      href="https://github.com/1mishrarajat"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce5f0] bg-[#f3f6fa] px-3.5 py-2.5 text-xs font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:bg-[#005a9c] hover:text-white"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/rajat-mishra-6a0822255/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce5f0] bg-[#f3f6fa] px-3.5 py-2.5 text-xs font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:bg-[#005a9c] hover:text-white"
                    >
                      <Linkedin size={15} />
                      LinkedIn
                    </a>
                    <a
                      href="/resume/Rajat-Mishra-Resume.pdf"
                      download="Rajat-Mishra-Resume.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#c8ddf0] bg-[#edf4fa] px-3.5 py-2.5 text-xs font-semibold text-[#004478] transition-colors hover:bg-[#005a9c] hover:text-white"
                    >
                      <Download size={15} />
                      Resume
                    </a>
                  </div>
                </div>

                {/* What Happens Next Mini Stepper */}
                <div className="pro-card rounded-2xl p-5 sm:p-6">
                  <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#005a9c]">
                    What happens next
                  </span>
                  <ol className="mt-4 space-y-3 text-sm">
                    {[
                      [
                        "01",
                        "Share your scope",
                        "Send your goals, timeline, and links.",
                      ],
                      [
                        "02",
                        "Quick review & reply",
                        "I respond within 24 hours with clarifying questions or ideas.",
                      ],
                      [
                        "03",
                        "Clear plan & kickoff",
                        "Agree on architecture, milestones, and launch schedule.",
                      ],
                    ].map(([num, title, desc]) => (
                      <li key={num} className="flex items-start gap-3">
                        <span className="mono-font mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#edf4fa] text-[11px] font-bold text-[#005a9c]">
                          {num}
                        </span>
                        <div>
                          <p className="font-bold text-[#071426]">{title}</p>
                          <p className="text-xs leading-5 text-[#64748b]">
                            {desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* RIGHT: Project & Role Inquiry Form */}
              <div className="pro-card-static rounded-2xl p-6 sm:p-8 lg:p-10">
                <div className="border-b border-[#e8eff7] pb-6">
                  <p className="mono-font text-[11px] font-semibold uppercase tracking-[0.18em] text-[#005a9c]">
                    Project &amp; Hiring Brief
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#071426] sm:text-3xl">
                    Tell me what you&apos;re building.
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  {/* Inquiry Type Selector */}
                  <div>
                    <p className="mb-2.5 text-xs font-semibold text-[#33465c]">
                      What can I help you with?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {inquiryTypes.map((type) => {
                        const active = selectedType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#005a9c] bg-[#005a9c] text-white shadow-[0_6px_16px_-4px_rgba(0,90,156,0.45)]"
                                : "border-[#dce5f0] bg-[#f3f6fa] text-[#43556b] hover:border-[#005a9c] hover:text-[#005a9c]"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline Selector */}
                  <div>
                    <p className="mb-2.5 text-xs font-semibold text-[#33465c]">
                      Target timeline
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {timelineOptions.map((item) => {
                        const active = selectedTimeline === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setSelectedTimeline(item)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#071426] bg-[#071426] text-white"
                                : "border-[#dce5f0] bg-white text-[#43556b] hover:border-[#9dc0df]"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-xs font-semibold text-[#33465c]"
                      >
                        Your name <span className="text-[#005a9c]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs font-semibold text-[#33465c]"
                      >
                        Email address <span className="text-[#005a9c]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-xs font-semibold text-[#33465c]"
                    >
                      Subject <span className="text-[#005a9c]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Next.js storefront or Full Stack role"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs font-semibold text-[#33465c]"
                    >
                      Project details <span className="text-[#005a9c]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your goals, key features, existing links, or any details that would help..."
                      className={`${inputClass} resize-y leading-6`}
                    />
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="group flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(0,90,156,0.48)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(0,90,156,0.62)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSending ? "Sending inquiry..." : "Send inquiry"}
                      {!isSending && (
                        <Send
                          size={16}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      )}
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        formData.message.trim()
                          ? `Hi Rajat, [${selectedType} · ${selectedTimeline}] ${formData.subject.trim() ? formData.subject.trim() + " — " : ""}${formData.message.trim()}`
                          : `Hi Rajat, I'd like to discuss a ${selectedType} (${selectedTimeline}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-emerald-300 bg-emerald-50 px-6 py-3.5 text-sm font-semibold text-emerald-800 transition-all hover:-translate-y-0.5 hover:border-[#16a34a] hover:bg-[#16a34a] hover:text-white"
                    >
                      <WhatsAppIcon size={17} />
                      WhatsApp Chat
                    </a>
                  </div>

                  {emailStatus === "success" && (
                    <div
                      role="status"
                      className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800"
                    >
                      <CheckCircle2 size={17} />
                      Message sent successfully! I&apos;ll get back to you soon.
                    </div>
                  )}

                  {emailStatus === "error" && (
                    <div
                      role="alert"
                      className="space-y-3 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700"
                    >
                      <p>
                        Email service could not deliver right now. You can reach
                        me directly at{" "}
                        <a href={`mailto:${emailAddress}`} className="underline">
                          {emailAddress}
                        </a>
                        .
                      </p>
                      <div className="flex flex-wrap justify-center gap-2.5">
                        <a
                          href={`mailto:${emailAddress}?subject=${encodeURIComponent(
                            `[${selectedType}] ${formData.subject.trim() || "Portfolio Inquiry"}`
                          )}&body=${encodeURIComponent(
                            `Name: ${formData.name}\nEmail: ${formData.email}\nTimeline: ${selectedTimeline}\n\n${formData.message}`
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#005a9c] shadow-2xs ring-1 ring-[#c8ddf0] hover:bg-[#edf4fa]"
                        >
                          <Mail size={13} />
                          Open in Email App
                        </a>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* ENGINEERING CONFIDENCE BAND */}
        <section className="bg-[#071426] py-14 text-white">
          <div className="container-page">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Direct Engineer Communication",
                  text: "Work directly with the developer writing the code—clear updates and zero middlemen.",
                },
                {
                  icon: CheckCircle2,
                  title: "Clean Production Handover",
                  text: "Organized repositories, responsive layouts, and tested workflows ready for growth.",
                },
                {
                  icon: ArrowUpRight,
                  title: "Explore Before Reaching Out",
                  text: "Review 16+ live projects and detailed service deliverables before we hop on a call.",
                  links: true,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="pro-card-dark rounded-2xl p-6">
                    <Icon size={20} className="text-[#38bdf8]" />
                    <h3 className="mt-4 text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300/80">
                      {item.text}
                    </p>
                    {item.links && (
                      <div className="mt-4 flex gap-4 text-xs font-semibold text-[#7dd3fc]">
                        <Link href="/project" className="hover:underline">
                          View Projects →
                        </Link>
                        <Link href="/services" className="hover:underline">
                          View Services →
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <ThankYouModal
        submission={submittedInfo}
        onClose={() => setSubmittedInfo(null)}
      />
      <Footer />
    </>
  );
}
