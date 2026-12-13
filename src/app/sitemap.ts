import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projectPath, projects } from "@/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];

  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: `${site.url}${projectPath(project)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
