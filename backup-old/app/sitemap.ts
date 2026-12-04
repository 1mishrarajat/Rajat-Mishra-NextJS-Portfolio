
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rajat-mishra-portfolio.vercel.app";

  const pages = [
    "",
    "/about",
    "/project",
    "/services",
    "/contact",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
  }));
}
