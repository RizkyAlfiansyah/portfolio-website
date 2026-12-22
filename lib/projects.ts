import type { Locale } from "./locale";
import "server-only";
import { cache } from "react";
import { fallbackProjects } from "./projects-fallback";

export type MediaAsset = {
  url: string;
  alt: string | null;
  width: number | null;
  height: number | null;
  sizes?: Record<string, unknown>;
};

export type ProjectSummary = {
  id: string | number;
  slug: string;
  title: string;
  tagline: string | null;
  summary: string;
  category: "personal" | "client" | "freelance";
  role: string | null;
  client: string | null;
  period: string | null;
  projectStatus: "live" | "in-development" | "private";
  featured: boolean;
  sortOrder: number;
  techStack: string[];
  coverImage: MediaAsset | null;
  liveUrl: string | null;
  repoUrl: string | null;
  privacyNote: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
};

export type ProjectDetail = ProjectSummary & {
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  impact: string | null;
  highlights: string[];
  gallery: {
    image: MediaAsset;
    caption: string | null;
    viewport: "mobile" | "desktop" | "tablet";
  }[];
};

type Neighbor = Pick<ProjectSummary, "slug" | "title"> & { tagline?: string | null };
type Navigation = { prev: Neighbor | null; next: Neighbor | null };
type DetailResponse = { doc: ProjectDetail; navigation: Navigation };

const cms = (process.env.RENCRAFT_CMS_URL || "https://cms.spendly.ai.id").replace(/\/+$/, "");
const site = encodeURIComponent(process.env.RENCRAFT_CMS_SITE_SLUG || "rencraft");
const endpoint = `${cms}/api/public/sites/${site}/projects`;

async function request<T>(path: string) {
  try {
    const response = await fetch(endpoint + path, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000)
    });
    const data: T | null = response.status === 200 ? await response.json() : null;
    return { status: response.status, data };
  } catch {
    return { status: 0, data: null };
  }
}

async function publishedProjects(locale: Locale) {
  const projects: ProjectSummary[] = [];
  for (let page = 1; ; page++) {
    const { data, status } = await request<{ docs: ProjectSummary[]; hasNextPage?: boolean }>(`?locale=${locale}&limit=100&page=${page}`);
    if (status !== 200) return null;
    if (!Array.isArray(data?.docs)) return [];
    projects.push(...data.docs);
    if (!data.hasNextPage || !data.docs.length) return projects;
  }
}

function translated<T>(english: T, local: T | undefined): T {
  if (local == null || (typeof local === "string" && !local.trim())) return english;
  if (Array.isArray(english) && Array.isArray(local)) {
    return english.map((item, i) => translated(item, local[i])).concat(local.slice(english.length)) as T;
  }
  if (english && typeof english === "object" && typeof local === "object") {
    const result = { ...english };
    for (const key in local) result[key] = translated(english[key], local[key]);
    return result;
  }
  return local;
}

export async function getProjects(locale: Locale): Promise<ProjectSummary[]> {
  const [english, local] = await Promise.all([
    publishedProjects("en"), locale === "id" ? publishedProjects("id") : null
  ]);
  const projects = english ?? fallbackProjects;
  if (locale === "en") return projects;
  const bySlug = new Map(local?.map(project => [project.slug, project]));
  return projects.map(project => translated(project, bySlug.get(project.slug)));
}

export const getProjectBySlug = cache(async (slug: string, locale: Locale) => {
  if (!slug || slug === "." || slug === "..") return null;
  const detail = (language: Locale) => request<DetailResponse>(`/${encodeURIComponent(slug)}?locale=${language}`);
  const [{ data, status }, local] = await Promise.all([detail("en"), locale === "id" ? detail("id") : null]);
  if (data?.doc) {
    if (locale === "en") return { project: data.doc, navigation: data.navigation };
    const { doc, navigation } = translated(data, local?.data ?? undefined);
    return { project: doc, navigation };
  }

  // Before deployment the CMS returns a route-level 404 even for known projects.
  const published = await publishedProjects("en");
  if (status === 404 && published) return null;

  const projects = locale === "id" ? await getProjects(locale) : published ?? fallbackProjects;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return null;

  // If only the detail service is down, keep the published summary and order.
  const project: ProjectDetail = {
    overview: projects[index].tagline ? projects[index].summary : null,
    challenge: null, solution: null, impact: null, highlights: [], gallery: [],
    ...projects[index]
  };
  const navigation: Navigation = { prev: projects[index - 1] ?? null, next: projects[index + 1] ?? null };
  return { project, navigation };
});
