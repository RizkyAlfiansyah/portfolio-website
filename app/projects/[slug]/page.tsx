import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionIcon } from "@/components/icons";
import { SectionReveals } from "@/components/section-reveals";
import { AnimatedThemeToggle } from "@/components/magicui/animated-theme-toggle";
import { ProjectGallery } from "@/components/project-gallery";
import { ProjectMeta, TechStack } from "@/components/project-meta";
import { ProjectPending } from "@/components/project-pending";
import { RaggedRule } from "@/components/tear";
import { getProjectBySlug } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

// Generate pages on first visit so CMS outages don't stall builds across 50 slugs.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await getProjectBySlug((await params).slug);
  if (!result) return { title: "Project unavailable", robots: { index: false } };
  const { title, slug, summary, tagline, coverImage } = result.project;
  const canonical = `/projects/${encodeURIComponent(slug)}`;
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
    alternates: { canonical },
    openGraph: { type: "article", title, description, url: canonical, images },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

export default async function ProjectPage({ params }: Props) {
  const result = await getProjectBySlug((await params).slug);
  if (!result) notFound();
  const { project, navigation } = result;
  const { coverImage, liveUrl, repoUrl, gallery, highlights, techStack } = project;
  const sections = [
    { title: "Overview", body: project.overview },
    { title: "The challenge", body: project.challenge },
    { title: "The solution & architecture", body: project.solution },
    { title: "Key highlights", body: highlights.length > 0 && (
      <ol className="divide-y divide-[var(--band-line-soft)]">
        {highlights.map((highlight, index) => (
          <li key={index} className="flex gap-5 py-3 first:pt-0">
            <span className="folio shrink-0 whitespace-nowrap pt-1.5" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {highlight}
          </li>
        ))}
      </ol>
    ) },
    { title: "Tech stack", body: techStack.length > 0 && <TechStack items={techStack} /> },
    { title: "Impact", body: project.impact }
  ].filter(({ body }) => typeof body === "string" ? body.trim() : body);

  return (
    <div className="band-cream min-h-screen">
      <a href="#case-study" className="skip-link">Skip to project</a>
      <header className="shell site-header">
        <nav aria-label="Portfolio" className="site-bar card flex items-center gap-4 px-3 py-1.5 md:px-5 md:py-2.5">
          <Link href="/#projects" className="icon-button" aria-label="Back to projects" title="Back to projects">
            <ActionIcon name="back" />
          </Link>
          <span className="folio mr-auto">Projects / {project.category}</span>
          <AnimatedThemeToggle />
        </nav>
      </header>
      <main id="case-study">
        <SectionReveals />
        <article className="section-bg">
          <div className="shell pb-8 pt-12 md:pb-12 md:pt-20">
            <header className="card">
              <ProjectMeta project={project} />
              <h1 className="my-6 text-balance font-display text-[clamp(3.5rem,10vw,9rem)] leading-[0.94] tracking-[0.01em]">
                {project.title}
              </h1>
              {(project.tagline || project.summary) && (
                <p className="max-w-3xl text-balance text-xl leading-snug md:text-3xl">{project.tagline || project.summary}</p>
              )}
              <RaggedRule className="mb-6 mt-8" />
              <div className="flex flex-wrap items-center gap-6">
                <dl className="mr-auto flex flex-wrap gap-x-16 gap-y-4">
                  {project.role && <div><dt className="folio mb-1">Role</dt><dd>{project.role}</dd></div>}
                  {project.client && <div><dt className="folio mb-1">Client</dt><dd>{project.client}</dd></div>}
                </dl>
                {liveUrl && /^https?:\/\//i.test(liveUrl) && (
                  <a href={liveUrl} className="icon-button" target="_blank" rel="noreferrer" aria-label="Live demo" title="Live demo">
                    <ActionIcon name="external" />
                  </a>
                )}
                {repoUrl && /^https?:\/\//i.test(repoUrl) && (
                  <a href={repoUrl} className="icon-button" target="_blank" rel="noreferrer" aria-label="Source code" title="Source code">
                    <ActionIcon name="code" />
                  </a>
                )}
              </div>
            </header>
          </div>
          {project.privacyNote && (
            <aside className="shell mb-8">
              <div className="card flex gap-4 p-4 font-mono text-sm leading-relaxed">
                <span className="shrink-0"><ActionIcon name="lock" /></span>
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
                <h2 className="flex items-baseline gap-4 font-display text-3xl leading-none md:text-4xl">
                  <span className="folio shrink-0" aria-hidden="true">0{index + 1} /</span>
                  {title}
                </h2>
                <div className="min-w-0 max-w-prose whitespace-pre-line text-lg leading-relaxed md:text-xl md:leading-relaxed">
                  {typeof body === "string" ? <p>{body}</p> : body}
                </div>
              </section>
            ))}
          </div>
          {gallery.length > 0 && <ProjectGallery gallery={gallery} />}
        </article>
      </main>
      {(navigation.prev || navigation.next) && (
        <footer>
          <nav className="shell card-list grid gap-6 py-10 sm:grid-cols-2 md:py-16" aria-label="More projects">
            {(["prev", "next"] as const).map((direction) => {
              const neighbor = navigation[direction];
              if (!neighbor) return null;
              const previous = direction === "prev";
              const label = `${previous ? "Previous" : "Next"} project, ${neighbor.title}`;
              return (
                <Link key={direction} rel={direction} aria-label={label} title={label}
                  href={`/projects/${encodeURIComponent(neighbor.slug)}`}
                  className={`card relative flex items-center gap-4 ${previous ? "" : "flex-row-reverse text-right sm:col-start-2"}`}>
                  <ProjectPending />
                  <span className="shrink-0"><ActionIcon name={previous ? "back" : "next"} /></span>
                  <span className="font-display text-3xl leading-tight md:text-5xl">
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
