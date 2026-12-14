import { Fragment } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildAlternates, buildUrl, getPhp85ArticleSchema } from "@/lib/seo";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bug,
  Check,
  CheckCircle2,
  ChevronRight,
  Database,
  Globe,
  Layers3,
  Monitor,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";

export const metadata = {
  title: {
    absolute: "PHP 8.5 Security Updates & Features | Rajat Mishra",
  },
  description:
    "Patch critical PHP vulnerabilities, verify web-server runtimes, and learn PHP 8.5 features with practical examples.",
  alternates: buildAlternates("/blog/php-85"),
  openGraph: {
    title: "PHP 8.5 Security Updates & Features | Rajat Mishra",
    description:
      "Patch critical PHP vulnerabilities, verify web-server runtimes, and learn PHP 8.5 features with practical examples.",
    url: buildUrl("/blog/php-85"),
    siteName: "Rajat Mishra Portfolio",
    locale: "en_IN",
    type: "article",
  },
};

const sections = [
  ["What is PHP?", "what-is-php"],
  ["Security alert", "security-alert"],
  ["Patched versions", "understanding-risk"],
  ["How to fix it", "how-to-fix"],
  ["PHP 8.5 features", "php-features"],
  ["Upgrade checklist", "upgrade-checklist"],
  ["Key takeaways", "summary"],
];

const fixedVersions = [
  ["PHP 8.5", "8.5.12+"],
  ["PHP 8.4", "8.4.27+"],
  ["PHP 8.3", "8.3.36+"],
  ["PHP 8.2", "8.2.35+"],
];

const features = [
  {
    number: "01",
    icon: Workflow,
    title: "Pipe operator",
    description:
      "Pass a value through multiple transformations from left to right.",
    code: `$name = "  RAJAT  ";

$result = $name
    |> trim(...)
    |> strtolower(...);

echo $result; // rajat`,
    detail:
      "Useful for readable data transformations. Each operation receives the result of the previous operation.",
  },
  {
    number: "02",
    icon: Globe,
    title: "Built-in URI extension",
    description:
      "Work with structured URIs using PHP's built-in URI APIs.",
    code: `use Uri\\Rfc3986\\Uri;

$uri = new Uri(
    "https://example.com/products?id=10"
);

echo $uri->getHost(); // example.com`,
    detail:
      "Useful for API integrations and URL manipulation. Validate destinations before making requests or redirects.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Clone with property updates",
    description:
      "Create an object copy while updating selected properties.",
    code: `$user = new User("Rajat", "Developer");

$updated = clone($user, [
    "role" => "Senior Developer"
]);`,
    detail:
      "Helpful for immutable-style objects and data transfer objects. The original object remains unchanged.",
  },
  {
    number: "04",
    icon: Database,
    title: "Array helper functions",
    description:
      "Retrieve the first or last value in an array more conveniently.",
    code: `$users = ["Amit", "Rajat", "Priya"];

echo array_first($users); // Amit
echo array_last($users);  // Priya`,
    detail:
      "Both functions return null for an empty array. The last value is not automatically the newest database record.",
  },
  {
    number: "05",
    icon: CheckCircle2,
    title: "NoDiscard attribute",
    description:
      "Mark return values that should not be silently ignored.",
    code: `#[\\NoDiscard]
function calculateTotal(
    float $price,
    int $quantity
): float {
    return $price * $quantity;
}

$total = calculateTotal(500, 2);
echo $total; // 1000`,
    detail:
      "PHP can warn when a marked return value is ignored. This helps developers notice mistakes but does not replace validation or testing.",
  },
];

function SectionTitle({ number, eyebrow, title, description }) {
  return (
    <div className="mb-6">
      <div className="mb-3 flex items-center gap-3">
        <span className="mono-font flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#edf4fa] text-xs font-bold text-[#005a9c]">
          {number}
        </span>
        <span className="mono-font text-[11px] font-semibold uppercase tracking-[0.18em] text-[#005a9c]">
          {eyebrow}
        </span>
      </div>

      <h2 className="display-font text-2xl font-bold leading-tight text-[#071426] sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2.5 text-sm leading-7 text-[#43556b] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

function Code({ children, label = "PHP example" }) {
  return (
    <div className="pro-card-dark-static my-5 min-w-0 overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-[#193354] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/15" />
        </div>
        <span className="mono-font text-[11px] font-medium text-slate-400">
          {label}
        </span>
      </div>

      <pre className="mono-font max-w-full overflow-x-auto p-4 text-[12px] leading-7 text-slate-100 sm:p-5 sm:text-sm">
        <code>{children}</code>
      </pre>
    </div>
  );
}

function Callout({ title, children, type = "info" }) {
  const styles = {
    info: "border-[#c8ddf0] border-t-4 border-t-[#005a9c] bg-[#edf4fa] text-[#071426]",
    warning: "border-red-200 border-t-4 border-t-red-600 bg-red-50 text-red-950",
    success: "border-emerald-200 border-t-4 border-t-emerald-600 bg-emerald-50 text-emerald-950",
  };

  const Icon =
    type === "warning"
      ? AlertTriangle
      : type === "success"
        ? ShieldCheck
        : BookOpen;

  return (
    <div className={`my-6 rounded-2xl border p-5 shadow-xs sm:p-6 ${styles[type]}`}>
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="min-w-0 flex-1">
          <h3 className="font-bold">{title}</h3>
          <div className="mt-2 text-sm leading-7 opacity-90">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Step({ number, title, children }) {
  return (
    <div className="relative flex gap-4 pb-8 last:pb-0">
      <div className="flex shrink-0 flex-col items-center">
        <span className="mono-font flex h-9 w-9 items-center justify-center rounded-xl bg-[#005a9c] text-xs font-bold text-white shadow-xs">
          {number}
        </span>
        {number !== "06" && <span className="mt-2 w-px flex-1 bg-[#dce5f0]" />}
      </div>

      <div className="min-w-0 flex-1 pb-2">
        <h3 className="text-base font-bold text-[#071426]">{title}</h3>
        <div className="mt-2 text-sm leading-7 text-[#43556b]">{children}</div>
      </div>
    </div>
  );
}

function SecurityFlowDiagram() {
  const stages = [
    {
      number: "01",
      title: "Public request",
      text: "An attacker sends a crafted HTTP request. Signing in may not be required.",
      tone: "border-[#dce5f0] border-t-4 border-t-[#005a9c] bg-white",
      badge: "bg-[#edf4fa] text-[#005a9c]",
    },
    {
      number: "02",
      title: "PHP runtime",
      text: "An affected, unpatched runtime processes the request in a vulnerable way.",
      tone: "border-red-200 border-t-4 border-t-red-600 bg-red-50",
      badge: "bg-red-100 text-red-800",
    },
    {
      number: "03",
      title: "Possible compromise",
      text: "Successful exploitation could let an attacker run code on the server.",
      tone: "border-red-200 border-t-4 border-t-red-600 bg-red-50",
      badge: "bg-red-100 text-red-800",
    },
  ];

  return (
    <figure className="pro-card-static my-8 overflow-hidden rounded-2xl p-5 sm:p-7">
      <figcaption className="mb-5">
        <p className="mono-font text-[10px] font-bold uppercase tracking-[0.18em] text-[#005a9c]">
          Risk model
        </p>
        <h3 className="mt-1.5 text-xl font-bold text-[#071426] sm:text-2xl">
          How a vulnerable PHP runtime can be exploited
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-[#43556b]">
          Simplified risk model. Actual conditions and exposure depend on
          server setup and SAPI configuration.
        </p>
      </figcaption>

      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
        {stages.map((stage, index) => (
          <Fragment key={stage.number}>
            <div className={`rounded-xl border p-4 shadow-xs ${stage.tone}`}>
              <span
                className={`mono-font inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${stage.badge}`}
              >
                {stage.number}
              </span>
              <h4 className="mt-3 font-bold text-[#071426]">{stage.title}</h4>
              <p className="mt-1.5 text-sm leading-6 text-[#43556b]">
                {stage.text}
              </p>
            </div>
            {index < stages.length - 1 && (
              <div
                className="flex items-center justify-center py-1 text-[#005a9c]"
                aria-hidden="true"
              >
                <ArrowRight className="rotate-90 md:rotate-0" size={20} />
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
        <div>
          <p className="text-sm font-bold">The practical response</p>
          <p className="mt-1 text-sm leading-6">
            Upgrade the PHP runtime to the fixed release for your supported
            branch, then verify the version serving actual web requests.
            Application-level validation alone cannot replace a runtime patch.
          </p>
        </div>
      </div>
    </figure>
  );
}

export default function Php85ArticlePage() {
  return (
    <>
      <JsonLd data={getPhp85ArticleSchema()} />
      <Navbar />

      <main className="min-h-screen bg-[#f3f6fa] pt-[76px] text-[#071426]">
        <article>
          {/* HERO SECTION */}
          <header className="hero-glow relative isolate overflow-hidden border-b border-[#dce5f0] bg-white py-12 sm:py-16">
            <div
              aria-hidden="true"
              className="grid-paper pointer-events-none absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
            />

            <div className="container-page grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-semibold text-red-800">
                  <AlertTriangle size={14} />
                  Critical PHP security advisory
                </div>

                <h1 className="display-font mt-5 max-w-3xl text-4xl font-bold leading-[1.06] text-[#071426] sm:text-5xl lg:text-6xl">
                  Critical PHP{" "}
                  <span className="block bg-gradient-to-r from-[#005a9c] to-[#0284c7] bg-clip-text text-transparent">
                    Security Alert &amp; PHP 8.5 Guide
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-8 text-[#43556b] sm:text-lg">
                  Understand critical PHP runtime security advisories, learn how
                  to verify and patch the runtime serving live web traffic, and
                  explore key PHP 8.5 language improvements.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#security-alert"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#005a9c] to-[#004478] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(0,90,156,0.45)] transition-all hover:-translate-y-0.5"
                  >
                    Read security guide <ArrowRight size={15} />
                  </a>

                  <a
                    href="#what-is-php"
                    className="inline-flex items-center gap-2 rounded-full border border-[#c8ddf0] bg-white px-5 py-3 text-sm font-semibold text-[#071426] transition-colors hover:border-[#005a9c] hover:text-[#005a9c]"
                  >
                    Learn PHP basics <BookOpen size={15} />
                  </a>
                </div>
              </div>

              {/* Clean Code & Patched Versions Overview Panel */}
              <div className="pro-card-dark-static mx-auto w-full max-w-[490px] overflow-hidden rounded-2xl text-white">
                <div className="flex items-center justify-between border-b border-[#193354] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-[#7dd3fc]" />
                    <span className="mono-font text-xs text-slate-300">
                      php-8.5-overview.php
                    </span>
                  </div>
                  <span className="mono-font rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    v8.5.12+ patched
                  </span>
                </div>

                <div className="p-5">
                  <pre className="mono-font overflow-x-auto text-xs leading-7 text-slate-200 sm:text-[13px]">
                    <code>{`<?php
function normalizeName(string $input): string {
    return $input
        |> trim(...)
        |> strtolower(...);
}

echo normalizeName("  RAJAT  "); // rajat`}</code>
                  </pre>

                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#193354] pt-4 text-xs">
                    {fixedVersions.map(([branch, ver]) => (
                      <div
                        key={branch}
                        className="flex items-center justify-between rounded-lg border border-[#193354] bg-[#071426]/90 px-3 py-2"
                      >
                        <span className="font-semibold text-slate-300">
                          {branch}
                        </span>
                        <span className="mono-font font-semibold text-emerald-400">
                          {ver}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* ARTICLE BODY + TOC */}
          <div className="container-page grid min-w-0 gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-14">
            <div className="min-w-0">
              {/* WHAT IS PHP */}
              <section id="what-is-php" className="scroll-mt-28">
                <SectionTitle
                  number="01"
                  eyebrow="Start with the basics"
                  title="What is PHP?"
                />

                <p className="text-base leading-8 text-[#43556b]">
                  PHP is a server-side programming language used to build
                  dynamic websites, REST APIs, content management systems, and
                  e-commerce applications. It processes requests, validates form
                  data, runs business logic, queries databases, and returns
                  responses to browsers.
                </p>

                <div className="my-8 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      number: "01",
                      icon: Monitor,
                      title: "Frontend",
                      subtitle: "Client Side",
                      text: "The browser renders the interface, displays content, and sends HTTP requests to the backend.",
                      tags: ["HTML", "CSS", "JavaScript"],
                    },
                    {
                      number: "02",
                      icon: Server,
                      title: "PHP Backend",
                      subtitle: "Server Side",
                      text: "PHP processes requests, validates input, handles business logic, and generates responses.",
                      tags: ["Validation", "Logic", "Auth"],
                    },
                    {
                      number: "03",
                      icon: Database,
                      title: "Database",
                      subtitle: "Data Layer",
                      text: "Stores and retrieves application data such as user accounts, products, and orders.",
                      tags: ["MySQL", "CRUD"],
                    },
                  ].map(({ number, icon: Icon, title, subtitle, text, tags }) => (
                    <div key={title} className="pro-card rounded-2xl p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c]">
                          <Icon size={20} />
                        </div>
                        <span className="mono-font text-xs font-bold text-[#005a9c]">
                          {number}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-[#071426]">
                          {title}
                        </h3>
                        <span className="rounded-full bg-[#edf4fa] px-2 py-0.5 text-[10px] font-semibold text-[#004478]">
                          {subtitle}
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-6 text-[#43556b]">
                        {text}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#d6e4f2] bg-[#f3f6fa] px-2 py-0.5 text-[11px] font-semibold text-[#004478]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pro-card-static rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-[#071426]">
                    How PHP works
                  </h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[
                      ["01", "Browser", "A user requests a page."],
                      ["02", "Web server", "The request is routed to PHP."],
                      ["03", "PHP runtime", "PHP executes the server-side code."],
                      ["04", "Database", "Data is queried or updated if needed."],
                      ["05", "Response", "The server returns HTML or JSON."],
                      ["06", "Browser", "The result is displayed to the user."],
                    ].map(([number, title, text]) => (
                      <div
                        key={number}
                        className="flex gap-3 rounded-xl border border-[#dce5f0] bg-[#f3f6fa] p-4"
                      >
                        <span className="mono-font text-xs font-bold text-[#005a9c]">
                          {number}
                        </span>
                        <div>
                          <h4 className="text-sm font-bold text-[#071426]">
                            {title}
                          </h4>
                          <p className="mt-0.5 text-sm leading-5 text-[#43556b]">
                            {text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Code label="Simple PHP example">{`<?php
$name = "Rajat";

echo "Hello, " . $name . "!";

// Output: Hello, Rajat!`}</Code>
              </section>

              {/* SECURITY ALERT */}
              <section id="security-alert" className="mt-14 scroll-mt-28">
                <div className="rounded-2xl border border-red-200 border-t-4 border-t-red-600 bg-red-50 p-6 shadow-sm sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
                      <AlertTriangle size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="mono-font text-[11px] font-bold uppercase tracking-[0.16em] text-red-800">
                        Security advisory · October 21, 2026
                      </p>

                      <h2 className="display-font mt-2 text-2xl font-bold leading-tight text-red-950 sm:text-3xl">
                        Critical PHP vulnerabilities
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-red-900/90">
                        On October 21, 2026, the PHP team announced two critical
                        vulnerabilities (CVE-2026-109618 and CVE-2026-109619)
                        that may allow unauthenticated remote code execution.
                        There is no complete application-level workaround:
                        install the fixed PHP release and verify your web-server
                        package details before deploying changes.
                      </p>

                      <a
                        href="https://www.php.net/archive/2026.php#2026-10-21-5"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-red-900 underline underline-offset-4"
                      >
                        Read official security advisory{" "}
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <SectionTitle
                    number="02"
                    eyebrow="Understand the problem"
                    title="What is the security issue?"
                    description="Remote code execution is a severe risk because it may allow an attacker to execute code on a vulnerable server."
                  />

                  <p className="text-base leading-8 text-[#43556b]">
                    Think of PHP as the engine that runs the server-side part of
                    a website. Updating React components, WordPress themes, or
                    Symfony / CodeIgniter 4 dependencies does not automatically update that
                    engine. If the PHP runtime handling web requests is
                    unpatched, an attacker may trigger the flaw before
                    application protections execute.
                  </p>

                  <SecurityFlowDiagram />

                  <div className="pro-card-static my-6 rounded-2xl p-5 sm:p-6">
                    <h3 className="text-lg font-bold text-[#071426]">
                      Important terms, explained simply
                    </h3>
                    <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="font-bold text-[#005a9c]">
                          Vulnerability
                        </dt>
                        <dd className="mt-1 text-sm leading-6 text-[#43556b]">
                          A weakness in software that can be abused to make it
                          behave in an unintended or unsafe way.
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[#005a9c]">
                          Remote code execution (RCE)
                        </dt>
                        <dd className="mt-1 text-sm leading-6 text-[#43556b]">
                          A flaw allowing an attacker to execute arbitrary code
                          on a remote server.
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[#005a9c]">
                          Unauthenticated
                        </dt>
                        <dd className="mt-1 text-sm leading-6 text-[#43556b]">
                          Exploitation may occur without needing a valid account
                          or login session.
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold text-[#005a9c]">PHP runtime</dt>
                        <dd className="mt-1 text-sm leading-6 text-[#43556b]">
                          The installed PHP interpreter and SAPI components that
                          execute PHP code on the server.
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 space-y-3">
                    {[
                      {
                        icon: Bug,
                        title: "Vulnerable runtime",
                        text: "A server runs a PHP build missing the security fixes.",
                      },
                      {
                        icon: Globe,
                        title: "Potential exploitation",
                        text: "A specially crafted HTTP request triggers the flaw under affected configurations.",
                      },
                      {
                        icon: ShieldCheck,
                        title: "Potential impact",
                        text: "Successful exploitation can compromise server integrity and hosted applications.",
                      },
                    ].map(({ icon: Icon, title, text }) => (
                      <div
                        key={title}
                        className="pro-card flex gap-4 rounded-2xl p-5"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                          <Icon size={19} />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#071426]">{title}</h3>
                          <p className="mt-1 text-sm leading-6 text-[#43556b]">
                            {text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* PATCHED VERSIONS */}
              <section id="understanding-risk" className="mt-14 scroll-mt-28">
                <SectionTitle
                  number="03"
                  eyebrow="Check your installation"
                  title="Which PHP versions are patched?"
                  description="Verify the fixed release for your branch against the official advisory and your hosting provider's package information."
                />

                <div className="pro-card-static overflow-hidden rounded-2xl">
                  <div className="grid grid-cols-2 gap-3 border-b border-[#dce5f0] bg-[#f3f6fa] px-5 py-3 text-xs font-bold uppercase tracking-wide text-[#33465c]">
                    <span>PHP branch</span>
                    <span>Reported fixed release</span>
                  </div>

                  {fixedVersions.map(([branch, version]) => (
                    <div
                      key={branch}
                      className="grid grid-cols-2 items-center gap-3 border-b border-[#e8eff7] px-5 py-4 last:border-0"
                    >
                      <span className="text-sm font-bold text-[#071426]">
                        {branch}
                      </span>
                      <span className="mono-font w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                        {version}
                      </span>
                    </div>
                  ))}
                </div>

                <Callout
                  title="Application updates are not runtime patches"
                  type="warning"
                >
                  Updating WordPress, Magento, Symfony, CodeIgniter 4, or a theme does not
                  update the PHP binary itself. Always confirm the runtime
                  version serving live HTTP requests.
                </Callout>
              </section>

              {/* FIX GUIDE */}
              <section id="how-to-fix" className="mt-14 scroll-mt-28">
                <SectionTitle
                  number="04"
                  eyebrow="Practical remediation"
                  title="How to fix the PHP security issue"
                  description="Check compatibility, back up your application, apply the fixed runtime, and verify in staging before production rollout."
                />

                <Step number="01" title="Check the PHP CLI version">
                  Run this command in your terminal:
                  <Code label="Terminal">{`php -v`}</Code>
                  Your CLI version may differ from the PHP version used by
                  Apache or PHP-FPM.
                </Step>

                <Step number="02" title="Check the web-server version">
                  Verify PHP-FPM, Apache, LiteSpeed, or your hosting control
                  panel configuration to confirm which PHP package actually
                  serves web traffic.
                </Step>

                <Step number="03" title="Check framework compatibility">
                  Review Symfony, CodeIgniter 4, Magento, WordPress, Composer
                  packages, and active PHP extensions before upgrading.
                </Step>

                <Step number="04" title="Back up your application">
                  Back up source code, database dumps, and environment
                  configuration with a tested rollback path.
                </Step>

                <Step number="05" title="Install the fixed release">
                  Use an official PHP package or trusted OS/hosting vendor
                  package and confirm the active runtime version.
                </Step>

                <Step number="06" title="Test and verify">
                  Verify authentication, forms, APIs, scheduled tasks, and
                  application logs after deployment.
                </Step>

                <Callout title="Useful verification commands">
                  <Code label="Terminal">{`php -v
composer check-platform-reqs`}</Code>
                  Run Composer checks inside your project directory and verify
                  the web-server runtime separately.
                </Callout>
              </section>

              {/* PHP FEATURES */}
              <section id="php-features" className="mt-14 scroll-mt-28">
                <SectionTitle
                  number="05"
                  eyebrow="Learn the language"
                  title="Useful PHP 8.5 features"
                  description="PHP 8.5 introduced language improvements separate from the October 2026 security patches. Use these examples on a PHP 8.5-compatible runtime."
                />

                <div className="space-y-5">
                  {features.map(
                    ({ number, icon: Icon, title, description, code, detail }) => (
                      <div
                        key={number}
                        className="pro-card rounded-2xl p-5 sm:p-7"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#c8ddf0] bg-[#edf4fa] text-[#005a9c]">
                            <Icon size={21} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="mono-font text-[10px] font-bold uppercase tracking-[0.16em] text-[#005a9c]">
                              Feature {number}
                            </p>
                            <h3 className="mt-1 text-xl font-bold text-[#071426]">
                              {title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-7 text-[#43556b]">
                              {description}
                            </p>
                          </div>
                        </div>

                        <Code label="PHP 8.5 example">{`<?php\n${code}`}</Code>

                        <div className="flex gap-3 rounded-xl border border-[#dce5f0] bg-[#f3f6fa] p-4">
                          <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#005a9c]" />
                          <p className="text-sm leading-6 text-[#43556b]">
                            {detail}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* CHECKLIST */}
              <section id="upgrade-checklist" className="mt-14 scroll-mt-28">
                <SectionTitle
                  number="06"
                  eyebrow="Production readiness"
                  title="PHP upgrade checklist"
                  description="Use this checklist before considering the upgrade complete."
                />

                <div className="space-y-3">
                  {[
                    "Identify the PHP version serving real web requests.",
                    "Confirm the fixed package or verified vendor backport.",
                    "Check framework, Composer, and extension compatibility.",
                    "Back up code, database, and configuration.",
                    "Test critical user journeys in staging.",
                    "Verify the live runtime and review logs.",
                    "Keep a tested rollback plan available.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="pro-card flex items-start gap-3 rounded-xl p-4"
                    >
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      <p className="text-sm leading-6 text-[#33465c]">{item}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* SUMMARY */}
              <section
                id="summary"
                className="pro-card-dark-static mt-14 scroll-mt-28 rounded-2xl p-6 text-white sm:p-9"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#005a9c]/35 text-[#7dd3fc]">
                  <ShieldCheck size={23} />
                </div>

                <p className="mono-font mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7dd3fc]">
                  Key takeaways
                </p>

                <h2 className="display-font mt-2.5 text-2xl font-bold leading-tight sm:text-4xl">
                  Secure the runtime. Test the app. Verify the fix.
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Runtime security patches and new language features serve
                  different purposes. Apply the fixed PHP release first, verify
                  compatibility, and test every critical route in production.
                </p>

                <Link
                  href="/blog"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0284c7] to-[#005a9c] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5"
                >
                  Explore more articles <ArrowRight size={15} />
                </Link>
              </section>

              {/* OFFICIAL REFERENCES */}
              <section className="mt-10 border-t border-[#dce5f0] pt-7">
                <h2 className="flex items-center gap-2 font-bold text-[#071426]">
                  <BookOpen size={18} className="text-[#005a9c]" />
                  Official references
                </h2>

                <ul className="mt-4 space-y-2.5 text-sm leading-6">
                  {[
                    [
                      "October 21, 2026 PHP security advisory",
                      "https://www.php.net/archive/2026.php#2026-10-21-5",
                    ],
                    [
                      "PHP 8.5 release announcement",
                      "https://www.php.net/releases/8.5/en.php",
                    ],
                    ["PHP changelog", "https://www.php.net/ChangeLog-8.php"],
                    [
                      "PHP 8.5 migration guide",
                      "https://www.php.net/manual/en/migration85.php",
                    ],
                    ["PHP official downloads", "https://www.php.net/downloads.php"],
                  ].map(([title, url]) => (
                    <li key={url}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#005a9c] underline decoration-[#b8cfe6] underline-offset-4 hover:text-[#004478]"
                      >
                        {title} <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* TABLE OF CONTENTS */}
            <aside className="hidden lg:block">
              <div className="pro-card-static sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl p-5">
                <p className="mono-font text-[11px] font-bold uppercase tracking-[0.18em] text-[#005a9c]">
                  <BookOpen size={13} className="mr-1.5 inline" />
                  On this page
                </p>

                <nav
                  aria-label="Article table of contents"
                  className="mt-4 space-y-1"
                >
                  {sections.map(([label, id], index) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      className="group flex items-start gap-2.5 rounded-xl px-3 py-2 text-sm text-[#43556b] transition-colors hover:bg-[#edf4fa] hover:text-[#005a9c]"
                    >
                      <span className="mono-font pt-0.5 text-[10px] font-bold text-[#64748b]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{label}</span>
                      <ChevronRight
                        size={14}
                        className="mt-0.5 opacity-0 transition group-hover:opacity-100"
                      />
                    </a>
                  ))}
                </nav>

                <div className="mt-5 rounded-xl border border-[#c8ddf0] bg-[#edf4fa] p-4">
                  <ShieldCheck size={18} className="text-[#005a9c]" />
                  <p className="mt-2 text-xs font-bold text-[#071426]">
                    Quick reminder
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#43556b]">
                    Check the PHP runtime used by your web server, not only the
                    CLI version.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
