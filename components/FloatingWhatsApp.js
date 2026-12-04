import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/contact";

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rajat Mishra on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#16a34a] px-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(22,163,74,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803d] hover:shadow-[0_18px_36px_-8px_rgba(21,128,61,0.7)] sm:px-4 print:hidden"
    >
      <span className="relative flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute -inset-1 animate-ping rounded-full bg-white/30 opacity-60 [animation-duration:2.8s]"
        />
        <WhatsAppIcon size={20} className="relative shrink-0" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
