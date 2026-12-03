import type { Metadata } from "next";
import { firm, siteUrl } from "./data";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const url = `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${firm.short}`,
      description,
      url,
      siteName: firm.name,
      locale: "en_KE",
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: firm.name }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${firm.short}`, description, images: ["/og.png"] },
  };
}
