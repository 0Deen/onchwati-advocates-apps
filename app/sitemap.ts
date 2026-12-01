import type { MetadataRoute } from "next";
import { articles, services, siteUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/team", "/insights", "/contact", "/consultation", "/privacy", "/terms"].map((p) => ({ url: `${siteUrl}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }));
  return [
    ...pages,
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${siteUrl}/insights/${a.slug}`, lastModified: a.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
