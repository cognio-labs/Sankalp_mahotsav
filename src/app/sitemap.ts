import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/event";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-11-27"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
