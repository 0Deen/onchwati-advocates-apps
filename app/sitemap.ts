
import type { MetadataRoute } from "next";
import { articles, services, siteUrl } from "@/lib/data";

const BASE_URL = siteUrl.replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Main website pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/team`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/insights`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/consultation`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Legal practice area pages
  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Only include reviewed and published legal articles
  const articlePages: MetadataRoute.Sitemap = articles
    .filter((article) => article.reviewed === true)
    .map((article) => ({
      url: `${BASE_URL}/insights/${article.slug}`,
      lastModified: article.date
        ? new Date(article.date)
        : undefined,
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  // Combine all indexable pages and remove duplicate URLs
  const allPages = [
    ...staticPages,
    ...servicePages,
    ...articlePages,
  ];

  const uniquePages = Array.from(
    new Map(allPages.map((page) => [page.url, page])).values()
  );

  return uniquePages;
}
