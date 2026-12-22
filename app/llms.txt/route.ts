import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const revalidate = 300;

export async function GET() {
  const projects = await getProjects("en");
  const lines = [
    "# Rencraft — Rizky Alfiansyah",
    "",
    "Rizky Alfiansyah is a Forward Deployed Engineer in Bali who builds and deploys AI products with React, Next.js and LLM APIs. He works at Palm Code.",
    "",
    "## Main sections",
    "",
    `- [Home](${new URL("/", siteUrl).href}): Portfolio overview with skills, experience and projects.`,
    `- [Skills](${new URL("/#skills", siteUrl).href}): Frontend, AI and deployment stack.`,
    `- [Experience](${new URL("/#experience", siteUrl).href}): Career history.`,
    `- [Projects](${new URL("/#projects", siteUrl).href}): Case studies grid.`,
    `- [Contact](${new URL("/#contact", siteUrl).href}): Inquiries.`,
    "",
    "## Projects",
    "",
    ...projects.map(project =>
      `- [${project.title}](${new URL(`/projects/${encodeURIComponent(project.slug)}`, siteUrl).href}): ${project.summary || project.tagline || project.title}`
    ),
    "",
    `Also available in Bahasa Indonesia at ${new URL("/id", siteUrl).href}.`
  ];
  return new Response(lines.join("\n") + "\n", {
    headers: { "content-type": "text/plain; charset=utf-8" }
  });
}
