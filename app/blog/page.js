import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, BookOpen, ShieldAlert, Terminal } from "lucide-react";
import { buildAlternates, buildUrl, getBlogSchema } from "@/lib/seo";

export const metadata = {
  title: {
    absolute: "Blog | Full Stack Developer Notes – Rajat Mishra",
  },
  description:
    "Technical guides on PHP 8.5, web security, Next.js & backend engineering by Full Stack Expert Rajat Mishra.",
  alternates: buildAlternates("/blog"),
  openGraph: {
    title: "Blog | Full Stack Developer Notes – Rajat Mishra",
    description:
      "Technical guides on PHP 8.5, web security, Next.js & backend engineering by Full Stack Expert Rajat Mishra.",
    url: buildUrl("/blog"),
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "website",
  },
};

const blogPosts = [
  {
    tag: "PHP 8.5 · Security & Language",
    date: "October 2026",
    title: "PHP 8.5: Security Updates, Pipe Operator & Practical Upgrades",
    description:
      "Understand critical PHP runtime security updates, learn how to verify web-server versions, and explore new PHP 8.5 language features.",
    slug: "/blog/php-85",
    codePreview: `$name = "  RAJAT  ";
$result = $name
    |> trim(...)
    |> strtolower(...);`,
  },
];

export default function BlogPage() {
  return (
    <>
      <JsonLd data={getBlogSchema()} />
      <Navbar />

      <main className="min-h-screen bg-[#f3f6fa] pt-[76px] text-[#071426]">
        {/* Editorial Header */}
        <section className="hero-glow relative isolate border-b border-[#dce5f0] bg-white py-14 sm:py-16">
          <div
            aria-hidden="true"
            className="grid-paper pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_80%)]"
          />

          <div className="container-page">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c8ddf0] bg-[#edf4fa] px-3.5 py-1.5">
                <BookOpen size={14} className="text-[#005a9c]" />
                <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.16em] text-[#004478]">
                  Engineering Blog
                </span>
              </div>

              <h1 className="display-font mt-5 text-4xl font-bold leading-tight text-[#071426] sm:text-5xl">
                Notes on web architecture,{" "}
                <span className="bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                  PHP, and modern frontend.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#43556b] sm:text-lg">
                Practical guides, runtime security advisories, and lessons from
                building production web applications.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {["PHP 8.5", "Security", "Next.js", "Backend Architecture"].map(
                  (topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-[#d6e4f2] bg-[#edf4fa] px-3 py-1.5 text-xs font-semibold text-[#004478]"
                    >
                      {topic}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Blog Articles */}
        <section className="py-12 sm:py-16">
          <div className="container-page">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-[#005a9c]" />
                <p className="mono-font text-xs font-semibold uppercase tracking-[0.2em] text-[#005a9c]">
                  Latest Articles
                </p>
              </div>
              <span className="text-xs font-medium text-[#64748b]">
                {blogPosts.length} published
              </span>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <article key={post.title} className="group h-full">
                  <Link
                    href={post.slug}
                    aria-label={`Read article: ${post.title}`}
                    className="pro-card flex h-full flex-col overflow-hidden rounded-2xl"
                  >
                    {/* Code & Advisory Cover */}
                    <div className="border-b border-[#dce5f0] bg-[#071426] p-5 text-white">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="mono-font inline-flex items-center gap-1.5 text-[#7dd3fc]">
                          <Terminal size={13} />
                          php-8.5.php
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-red-300">
                          <ShieldAlert size={11} />
                          Security Advisory
                        </span>
                      </div>

                      <pre className="mono-font mt-4 overflow-hidden rounded-xl border border-[#193354] bg-[#040c18] p-3.5 text-[11px] leading-6 text-slate-200">
                        <code>{post.codePreview}</code>
                      </pre>
                    </div>

                    {/* Blog Content */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="mono-font text-[11px] font-semibold text-[#005a9c]">
                          {post.tag}
                        </span>
                        <span className="text-xs text-[#64748b]">
                          {post.date}
                        </span>
                      </div>

                      <h2 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#071426] transition-colors group-hover:text-[#005a9c]">
                        {post.title}
                      </h2>

                      <p className="mt-3 flex-1 text-sm leading-6 text-[#43556b]">
                        {post.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-[#e8eff7] pt-4">
                        <span className="text-sm font-semibold text-[#071426] transition-colors group-hover:text-[#005a9c]">
                          Read article
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c] transition-all group-hover:border-[#005a9c] group-hover:bg-[#005a9c] group-hover:text-white"
                        >
                          <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
