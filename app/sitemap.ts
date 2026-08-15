import type { MetadataRoute } from "next";
import { work } from "@/content/work";
import { SITE_URL } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...work.map((item) => ({
      url: `${SITE_URL}/work/${item.slug}`,
      priority: 0.8,
    })),
  ];
}
