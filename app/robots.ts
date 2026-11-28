import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://rajat-mishra-portfolio.vercel.app/sitemap.xml",
    host: "https://rajat-mishra-portfolio.vercel.app",
  };
}
