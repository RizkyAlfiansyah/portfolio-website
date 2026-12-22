import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import { languages, ogLocale } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionIcon } from "@/components/icons";
import { SectionReveals } from "@/components/section-reveals";
import { ProjectBackLink } from "@/components/project-back-link";
import { SiteHeader } from "@/components/site-header";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectMeta, TechStack } from "@/components/project-meta";
import { ProjectPending } from "@/components/project-pending";
import { RaggedRule } from "@/components/tear";
import { getProjectBySlug, getProjects } from "@/lib/projects";
import { projectGraph } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";

export async function projectMetadata(projectSlug: string, locale: Locale): Promise<Metadata> {
  const result = await getProjectBySlug(projectSlug, locale);
  if (!result) return { title: messages[locale].missing, robots: { index: false } };
  const { title, slug, summary, tagline, coverImage } = result.project;
  const urls = languages(`/projects/${encodeURIComponent(slug)}`);
  const canonical = urls[locale];
  const description = summary || tagline || title;
  const images = coverImage?.url
    ? [{
        url: coverImage.url,
        alt: coverImage.alt || title,
        ...(coverImage.width ? { width: coverImage.width } : {}),
        ...(coverImage.height ? { height: coverImage.height } : {})
      }]
    : ["/opengraph-image.png"];
  return {
    title,
    description,
    alternates: { canonical, languages: urls },
    openGraph: { type: "article", locale: ogLocale[locale], alternateLocale: [ogLocale[locale === "en" ? "id" : "en"]], title, description, url: canonical, images },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

export default async function ProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const t = messages[locale];
  const [result, projects] = await Promise.all([getProjectBySlug(slug, locale), getProjects(locale)]);
  if (!result) notFound();
  const categories = new Map(projects.map(project => [project.slug, project.category]));
  const { project, navigation } = result;
  const { coverImage, liveUrl, repoUrl, gallery, highlights, techStack } = project;
  const sections = [
    { title: t.overview, body: project.overview },
    { title: t.challenge, body: project.challenge },
    { title: t.solution, body: project.solution },
    { title: t.highlights, body: highlights.length > 0 && (
      <ol className="divide-y divide-[var(--band-line-soft)]">
        {highlights.map((highlight, index) => (
          <li key={index} className="flex gap-5 py-3 first:pt-0">
            <span className="folio shrink-0 whitespace-nowrap pt-1.5" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {highlight}
          </li>
        ))}
      </ol>
    ) },
    { title: t.stack, body: techStack.length > 0 && <TechStack items={techStack} /> },
    { title: t.impact, body: project.impact }
  ].filter(({ body }) => typeof body === "string" ? body.trim() : body);

  return (
    <div className="project-page band-cream min-h-screen">
      <JsonLd data={projectGraph(project, locale)} />
      <a href="#case-study" className="skip-link">{t.skipProject}</a>
      <SiteHeader locale={locale} detail />
      <main id="case-study">
        <SectionReveals />
        <article className="section-bg">
          <div className="shell pb-8 pt-12 md:pb-12 md:pt-20">
            <nav aria-label={t.breadcrumb} className="mb-6 flex items-center gap-4">
              <ProjectBackLink category={project.category} />
              <span className="folio">{t.nav.projects} / {t.categories[project.category]}</span>
            </nav>
            <header className="card">
              <ProjectMeta locale={locale} project={project} />
              <h1 className="sticker-text my-6 text-balance text-[clamp(1.5rem,5vw,3.625rem)] leading-tight">
                {project.title}
              </h1>
              {(project.tagline || project.summary) && (
                <p className="max-w-3xl text-balance text-xl leading-snug md:text-3xl">{project.tagline || project.summary}</p>
              )}
              <RaggedRule className="mb-6 mt-8" />
              <div className="flex flex-wrap items-center gap-6">
                <dl className="mr-auto flex flex-wrap gap-x-16 gap-y-4">
                  {project.role && <div><dt className="folio mb-1">{t.role}</dt><dd>{project.role}</dd></div>}
                  {project.client && <div><dt className="folio mb-1">{t.client}</dt><dd>{project.client}</dd></div>}
                </dl>
                {liveUrl && /^https?:\/\//i.test(liveUrl) && (
                  <a href={liveUrl} className="icon-button" target="_blank" rel="noreferrer" aria-label={t.demo} title={t.demo}
                    data-umami-event="outbound_click" data-umami-event-host={hostOf(liveUrl)} data-umami-event-locale={locale}>
                    <ActionIcon name="external" />
                  </a>
                )}
                {repoUrl && /^https?:\/\//i.test(repoUrl) && (
                  <a href={repoUrl} className="icon-button" target="_blank" rel="noreferrer" aria-label={t.source} title={t.source}
                    data-umami-event="outbound_click" data-umami-event-host={hostOf(repoUrl)} data-umami-event-locale={locale}>
                    <ActionIcon name="code" />
                  </a>
                )}
              </div>
            </header>
          </div>
          {project.privacyNote && (
            <aside className="shell mb-8">
              <div className="card flex gap-4 p-4 text-sm leading-relaxed">
                <span className="skill-tile size-10 shrink-0"><ActionIcon name="lock" /></span>
                <p>{project.privacyNote}</p>
              </div>
            </aside>
          )}
          {coverImage?.url && (
            <div className="shell mb-12 md:mb-20">
              <Image className="card h-auto max-h-[85svh] p-0 object-contain"
                src={coverImage.url} alt={coverImage.alt || project.title}
                width={coverImage.width || 1600} height={coverImage.height || 1000}
                preload fetchPriority="high" sizes="(min-width: 1336px) 1224px, 92vw" />
            </div>
          )}
          <div className="shell card-list grid gap-8 pb-12 md:pb-20">
            {sections.map(({ title, body }, index) => (
              <section key={title} className="card grid min-w-0 gap-5 py-8 md:grid-cols-[1fr_1.65fr] md:gap-12 md:py-12">
                <h2 className="flex items-baseline gap-3 font-display text-2xl leading-tight md:text-[1.375rem] lg:text-3xl">
                  <span className="folio shrink-0" aria-hidden="true">0{index + 1} /</span>
                  {title}
                </h2>
                <div className="min-w-0 max-w-prose whitespace-pre-line text-lg leading-relaxed md:text-xl md:leading-relaxed">
                  {typeof body === "string" ? <p>{body}</p> : body}
                </div>
              </section>
            ))}
          </div>
          {gallery.length > 0 && <ProjectGallery gallery={gallery} slug={project.slug} />}
        </article>
      </main>
      {(navigation.prev || navigation.next) && (
        <footer>
          <nav className="shell card-list grid gap-6 py-10 sm:grid-cols-2 md:py-16" aria-label={t.more}>
            {(["prev", "next"] as const).map((direction) => {
              const neighbor = navigation[direction];
              if (!neighbor) return null;
              const previous = direction === "prev";
              const label = `${previous ? t.prev : t.next}, ${neighbor.title}`;
              return (
                <Link key={direction} rel={direction} aria-label={label} title={label}
                  href={`${t.prefix}/projects/${encodeURIComponent(neighbor.slug)}`}
                  data-umami-event="project_open" data-umami-event-slug={neighbor.slug}
                  data-umami-event-category={categories.get(neighbor.slug) ?? ""}
                  data-umami-event-from="detail_nav" data-umami-event-locale={locale}
                  className={`card relative flex items-center gap-4 ${previous ? "" : "flex-row-reverse text-right sm:col-start-2"}`}>
                  <ProjectPending />
                  <span className="skill-tile size-10 shrink-0"><ActionIcon name={previous ? "back" : "next"} /></span>
                  <span className="font-display text-2xl leading-tight lg:text-4xl">
                    <span className="project-name">{neighbor.title}</span>
                  </span>
                </Link>
              );
            })}
          </nav>
        </footer>
      )}
    </div>
  );
}
