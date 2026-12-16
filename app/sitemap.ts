import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  return [
    { url: siteUrl.href },
    ...projects.map(({ slug, updatedAt, publishedAt }) => ({
      url: new URL(`/projects/${encodeURIComponent(slug)}`, siteUrl).href,
      lastModified: updatedAt || publishedAt || undefined
    }))
  ];
}
