import { CONTACT_EMAIL } from "@/lib/contact";
import { projects } from "@/lib/projects";

function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }
  return "https://rajat-mishra-portfolio.vercel.app";
}

export const SITE_URL = resolveSiteUrl();

export function buildUrl(pathname = "") {
  if (!pathname || pathname === "/") return SITE_URL;
  return `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function buildAlternates(pathname = "") {
  const url = buildUrl(pathname);
  return {
    canonical: url,
    languages: {
      "en-IN": url,
      en: url,
      "x-default": url,
    },
  };
}

export const personNode = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Rajat Mishra",
  url: SITE_URL,
  image: `${SITE_URL}/images/rajat-mishra.jpg`,
  email: `mailto:${CONTACT_EMAIL}`,
  jobTitle: "Full Stack Developer & Full Stack Expert",
  description:
    "Full Stack Developer and Full Stack Expert in Lucknow, India specializing in React.js, Next.js, PHP, CodeIgniter 4, Symfony, MySQL, WordPress, and Magento 2.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "Risecore Technologies Pvt. Ltd.",
  },
  knowsAbout: [
    "Full Stack Development",
    "Full Stack Web Architecture",
    "React.js",
    "Next.js",
    "JavaScript",
    "PHP",
    "CodeIgniter 4",
    "Symfony",
    "MySQL",
    "WordPress",
    "Magento 2",
    "Hyvä Theme",
    "Tailwind CSS",
    "REST APIs",
  ],
  sameAs: [
    "https://www.linkedin.com/in/rajat-mishra-6a0822255/",
    "https://github.com/1mishrarajat",
  ],
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Rajat Mishra | Full Stack Developer & Expert in Lucknow",
  inLanguage: "en-IN",
  publisher: {
    "@id": `${SITE_URL}/#person`,
  },
};

export function breadcrumbNode(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildUrl(item.path),
    })),
  };
}

export function getHomeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      websiteNode,
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Rajat Mishra | Full Stack Developer & Expert in Lucknow",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "Rajat Mishra — Full Stack Web Development in Lucknow",
        url: SITE_URL,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: [
          "Lucknow",
          "Gomti Nagar, Lucknow",
          "Vibhuti Khand, Lucknow",
          "Uttar Pradesh",
          "India",
        ],
        serviceType: [
          "Full Stack Web Development",
          "React & Next.js Frontend Development",
          "PHP, CodeIgniter 4 & Symfony Backend Engineering",
          "E-commerce & Magento 2 Development",
        ],
      },
    ],
  };
}

export function getAboutSchema() {
  const url = buildUrl("/about");
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "AboutPage",
        "@id": `${url}#webpage`,
        url,
        name: "About Rajat Mishra | Full Stack Expert in Lucknow",
        about: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en-IN",
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };
}

export function getProjectsSchema() {
  const url = buildUrl("/project");
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: "Projects | Full Stack Developer in Lucknow – Rajat Mishra",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((proj, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: proj.title,
              description: proj.description,
              url: proj.url,
              image: `${SITE_URL}${proj.image}`,
              creator: { "@id": `${SITE_URL}/#person` },
            },
          })),
        },
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/project" },
      ]),
    ],
  };
}

export function getContactSchema() {
  const url = buildUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Hire Full Stack Expert in Lucknow | Contact Rajat Mishra",
        about: { "@id": `${SITE_URL}/#person` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en-IN",
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  };
}

export function getBlogSchema() {
  const url = buildUrl("/blog");
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "Blog",
        "@id": `${url}#blog`,
        url,
        name: "Blog | Full Stack Developer Notes – Rajat Mishra",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
        blogPost: [
          {
            "@type": "BlogPosting",
            headline: "PHP 8.5: Security Updates, Pipe Operator & Practical Upgrades",
            url: buildUrl("/blog/php-85"),
            author: { "@id": `${SITE_URL}/#person` },
          },
        ],
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
    ],
  };
}

export function getPhp85ArticleSchema() {
  const url = buildUrl("/blog/php-85");
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        url,
        headline: "PHP 8.5 Security Updates & Features Guide",
        description:
          "Patch critical PHP vulnerabilities, verify web-server runtimes, and learn PHP 8.5 features with practical examples.",
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        mainEntityOfPage: url,
        inLanguage: "en-IN",
        proficiencyLevel: "Intermediate",
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: "PHP 8.5 Guide", path: "/blog/php-85" },
      ]),
    ],
  };
}

export function getSlugSchema(slug) {
  const url = buildUrl(`/${slug}`);
  if (slug === "services") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        personNode,
        {
          "@type": "Service",
          "@id": `${url}#service`,
          name: "Full Stack Web Development Services in Lucknow",
          provider: { "@id": `${SITE_URL}/#person` },
          areaServed: ["Lucknow", "Gomti Nagar", "Vibhuti Khand", "India"],
          serviceType: [
            "Frontend Development (React.js, Next.js)",
            "Backend & REST APIs (PHP, CodeIgniter 4, Symfony, MySQL)",
            "E-commerce & CMS (WordPress, Magento 2, Hyvä, Shopify)",
          ],
          url,
        },
        breadcrumbNode([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]),
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: "Experience | Full Stack Developer in Lucknow – Rajat Mishra",
        mainEntity: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-IN",
      },
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Experience", path: "/experience" },
      ]),
    ],
  };
}
