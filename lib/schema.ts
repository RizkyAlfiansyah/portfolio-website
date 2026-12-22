import type { Locale } from "@/lib/locale";
import type { ProjectSummary } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

const githubUrl = "https://github.com/RizkyAlfiansyah";
const linkedInUrl = "https://www.linkedin.com/in/rizkyalfnsyah";
const portraitUrl = new URL("/rizky.webp", siteUrl).href;
const personId = new URL("/#person", siteUrl).href;

// Mirrors the Skills grid in components/skills.tsx (tools + concepts).
const knowsAbout = [
  "React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3",
  "Tailwind CSS", "Sass", "Ant Design", "Bootstrap", "Webflow", "Redux",
  "Google Maps API", "Airtable API", "Firebase", "Git", "Kotlin", "Vercel",
  "PHP", "Laravel", "Dokploy", "Coolify",
  "LLM API Integration", "Prompt Engineering", "Structured Response Parsing",
  "AI-Assisted Workflow Automation", "Zustand", "RESTful API Integration",
  "Responsive Web Design", "UI/UX Design Validation"
];

function inLanguage(locale: Locale) {
  return locale === "id" ? "id-ID" : "en-US";
}

function homeUrl(locale: Locale) {
  return new URL(locale === "id" ? "/id" : "/", siteUrl).href;
}

export function homeGraph(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Rizky Alfiansyah",
        jobTitle: "Forward Deployed Engineer",
        url: siteUrl.href,
        image: portraitUrl,
        sameAs: [githubUrl, linkedInUrl],
        knowsAbout,
        worksFor: { "@type": "Organization", name: "Palm Code" }
      },
      {
        "@type": "WebSite",
        name: "Rizky Alfiansyah",
        url: siteUrl.href,
        inLanguage: inLanguage(locale)
      }
    ]
  };
}

export function projectGraph(project: ProjectSummary, locale: Locale) {
  const projectUrl = new URL(
    `/projects/${encodeURIComponent(project.slug)}`,
    new URL(locale === "id" ? "/id" : "/", siteUrl)
  ).href;
  const t = {
    en: { home: "Home", projects: "Projects" },
    id: { home: "Beranda", projects: "Proyek" }
  }[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": new URL("#project", projectUrl).href,
        name: project.title,
        description: project.summary || project.tagline || project.title,
        image: project.coverImage?.url || portraitUrl,
        url: projectUrl,
        author: { "@id": personId },
        inLanguage: inLanguage(locale),
        ...(project.publishedAt ? { dateCreated: project.publishedAt } : {}),
        ...(project.updatedAt || project.publishedAt
          ? { dateModified: project.updatedAt || project.publishedAt }
          : {}),
        ...(project.techStack.length ? { keywords: project.techStack.join(", ") } : {})
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.home, item: homeUrl(locale) },
          { "@type": "ListItem", position: 2, name: t.projects, item: new URL(locale === "id" ? "/id/#projects" : "/#projects", siteUrl).href },
          { "@type": "ListItem", position: 3, name: project.title, item: projectUrl }
        ]
      }
    ]
  };
}
