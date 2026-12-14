import { Suspense } from "react";
import ContactPageClient from "@/components/ContactPageClient";
import JsonLd from "@/components/JsonLd";
import { buildAlternates, buildUrl, getContactSchema } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "Hire Full Stack Expert in Lucknow | Contact Rajat Mishra",
  },
  description:
    "Hire Rajat Mishra, Full Stack Developer & Expert in Lucknow, for React, Next.js, PHP, CodeIgniter 4, Symfony & e-commerce builds.",
  keywords: [
    "Hire Full Stack Developer in Lucknow",
    "Full Stack Expert in Lucknow",
    "Contact Rajat Mishra",
    "Freelance Web Developer Lucknow",
  ],
  alternates: buildAlternates("/contact"),
  openGraph: {
    title: "Hire Full Stack Expert in Lucknow | Contact Rajat Mishra",
    description:
      "Hire Rajat Mishra, Full Stack Developer & Expert in Lucknow, for React, Next.js, PHP, CodeIgniter 4, Symfony & e-commerce builds.",
    url: buildUrl("/contact"),
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={getContactSchema()} />
      <Suspense fallback={null}>
        <ContactPageClient />
      </Suspense>
    </>
  );
}
