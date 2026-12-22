import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/projects";
import { languages } from "@/lib/site";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects("en");
  const pages = [
    { path: "", lastModified: undefined },
    ...projects.map(({ slug, updatedAt, publishedAt }) => ({
      path: `/projects/${encodeURIComponent(slug)}`,
      lastModified: updatedAt || publishedAt || undefined
    }))
  ];
  return pages.flatMap(({ path, lastModified }) => {
    const urls = languages(path);
    return [urls.en, urls.id].map(url => ({ url, lastModified, alternates: { languages: urls } }));
  });
}
