import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Experience from "@/components/Experience";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildAlternates, buildUrl, getSlugSchema } from "@/lib/seo";

const pages = {
  experience: Experience,
};

const pageMetadata: Record<
  keyof typeof pages,
  { title: string; description: string }
> = {
  experience: {
    title: "Experience | Full Stack Developer in Lucknow",
    description:
      "2+ years of full stack engineering experience across React, Next.js, PHP, CodeIgniter 4, Symfony & Magento 2.",
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = pageMetadata[slug as keyof typeof pages];
  if (!meta) {
    if (slug === "projects") return {};
    return {
      title: { absolute: "404 – Page Not Found | Rajat Mishra" },
      robots: { index: false, follow: true },
    };
  }

  const canonicalUrl = buildUrl(`/${slug}`);

  return {
    title: { absolute: `${meta.title} – Rajat Mishra` },
    description: meta.description,
    alternates: buildAlternates(`/${slug}`),
    openGraph: {
      title: `${meta.title} – Rajat Mishra`,
      description: meta.description,
      url: canonicalUrl,
      siteName: "Rajat Mishra Portfolio",
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "projects") permanentRedirect("/project");

  const PageSection = pages[slug as keyof typeof pages];
  if (!PageSection) notFound();

  return (
    <>
      <JsonLd data={getSlugSchema(slug)} />
      <Navbar />
      <main className="min-h-screen bg-[#f3f6fa] pt-[76px]">
        <PageSection />
      </main>
      <Footer />
    </>
  );
}
