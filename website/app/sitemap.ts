import type { MetadataRoute } from "next";

const BASE = "https://www.colozent.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-27T00:00:00.000Z");

  return [
    {
      changeFrequency: "weekly",
      lastModified,
      priority: 1,
      url: `${BASE}/`,
    },
    {
      changeFrequency: "monthly",
      lastModified,
      priority: 0.9,
      url: `${BASE}/pricing`,
    },
    {
      changeFrequency: "weekly",
      lastModified,
      priority: 0.9,
      url: `${BASE}/calculator`,
    },
    {
      changeFrequency: "weekly",
      lastModified,
      priority: 0.9,
      url: `${BASE}/demo`,
    },
    {
      changeFrequency: "monthly",
      lastModified,
      priority: 0.8,
      url: `${BASE}/contact`,
    },
    {
      changeFrequency: "monthly",
      lastModified,
      priority: 0.7,
      url: `${BASE}/inside-call`,
    },
    {
      changeFrequency: "monthly",
      lastModified,
      priority: 0.7,
      url: `${BASE}/about`,
    },
    {
      changeFrequency: "yearly",
      lastModified,
      priority: 0.3,
      url: `${BASE}/privacy-policy`,
    },
    {
      changeFrequency: "yearly",
      lastModified,
      priority: 0.3,
      url: `${BASE}/terms-and-conditions`,
    },
  ];
}
