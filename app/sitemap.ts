import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!baseUrl) {
    return [];
  }
  return [
    {
      url: baseUrl.replace(/\/$/, ""),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
