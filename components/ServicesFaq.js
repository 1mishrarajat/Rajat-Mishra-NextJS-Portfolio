"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What technologies do you use for full-stack projects?",
    answer:
      "For frontend interfaces I primarily use React.js, Next.js, JavaScript, and Tailwind CSS. On the backend I build with PHP (CodeIgniter 4 / Symfony) and MySQL, and for e-commerce/CMS I specialize in WordPress, WooCommerce, Magento 2, Hyvä theme, and Shopify.",
  },
  {
    question: "Do you work with clients in Lucknow as well as remotely?",
    answer:
      "Yes. I am based in Lucknow, Uttar Pradesh and work directly with startups and local businesses across Gomti Nagar, Vibhuti Khand, and nearby areas, while also collaborating smoothly with remote teams across India and internationally.",
  },
  {
    question: "How are timelines and project scopes decided?",
    answer:
      "Every engagement starts with a clear requirement review. Once we confirm the features, integrations, and design scope, I share a milestone-based timeline—typically 1–2 weeks for landing or business sites and 3–6+ weeks for custom web applications or e-commerce builds.",
  },
  {
    question: "Do you provide support and maintenance after launch?",
    answer:
      "Yes. After deployment I verify Core Web Vitals, responsive layouts, forms, and server logs, and offer ongoing maintenance for security updates, feature additions, and performance improvements.",
  },
];

export default function ServicesFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3.5">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-all ${
              isOpen
                ? "border-[#b8cfe6] border-t-4 border-t-[#005a9c] bg-white shadow-[0_12px_30px_-10px_rgba(0,90,156,0.16)]"
                : "border-[#dce5f0] bg-[#f3f6fa] hover:border-[#b8cfe6] hover:bg-white"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-bold text-[#071426] sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-[#64748b] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#005a9c]" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-[#e4ecf5] px-5 py-4 text-sm leading-7 text-[#43556b]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
