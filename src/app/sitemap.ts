import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

// /judge is left out on purpose: robots.txt blocks it so crawlers don't trigger paid model calls.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/calculator`, changeFrequency: "yearly", priority: 0.8 },
  ];
}
