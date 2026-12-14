import type { MetadataRoute } from "next";
import { SITE_CONFIG, VENTURES } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.canonicalUrlPlaceholder;
  const lastModified = new Date("2026-12-14T00:00:00Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/ventures`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const ventureRoutes: MetadataRoute.Sitemap = VENTURES.map((venture) => ({
    url: `${baseUrl}/ventures/${venture.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...ventureRoutes];
}
