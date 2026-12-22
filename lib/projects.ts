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

async function publishedProjects() {
  const projects: ProjectSummary[] = [];
  for (let page = 1; ; page++) {
    const { data, status } = await request<{ docs: ProjectSummary[]; hasNextPage?: boolean }>(`?locale=en&limit=100&page=${page}`);
    if (status !== 200) return null;
    if (!Array.isArray(data?.docs)) return [];
    projects.push(...data.docs);
    if (!data.hasNextPage || !data.docs.length) return projects;
  }
}

export async function getProjects(): Promise<ProjectSummary[]> {
  return (await publishedProjects()) ?? fallbackProjects;
}

export const getProjectBySlug = cache(async (slug: string) => {
  if (!slug || slug === "." || slug === "..") return null;
  const { data, status } = await request<DetailResponse>(`/${encodeURIComponent(slug)}?locale=en`);
  if (status === 200) {
    return data?.doc ? { project: data.doc, navigation: data.navigation } : null;
  }

  // Before deployment the CMS returns a route-level 404 even for known projects.
  const published = await publishedProjects();
  if (status === 404 && published) return null;

  const projects = published ?? fallbackProjects;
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
