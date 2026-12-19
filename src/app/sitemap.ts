import type { MetadataRoute } from "next";
import { listProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/seo";
import { listServices } from "@/lib/services";

// Sitemap istek anında üretilir; proje/hizmet içeriği admin panelinden değişir.
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const projects = listProjects({ onlyPublished: true }).map((p) => ({
    url: `${SITE_URL}/projeler/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const services = listServices({ onlyPublished: true }).map((s) => ({
    url: `${SITE_URL}/hizmetler/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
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
    ...services,
    { url: `${SITE_URL}/kvkk`, changeFrequency: "yearly" as const, priority: 0.2 },
    ...projects,
  ];
}
