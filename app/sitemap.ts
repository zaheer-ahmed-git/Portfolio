import type { MetadataRoute } from "next";

const SITE_URL = "https://www.zaheerai.pro";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
