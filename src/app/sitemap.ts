import type { MetadataRoute } from "next";
import { listProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";

// Sitemap istek anında üretilir; proje/hizmet içeriği admin panelinden değişir.
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const projects = listProjects({ onlyPublished: true }).map((p) => ({
    url: `${SITE_URL}/projeler/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/projeler`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...projects,
  ];
}
