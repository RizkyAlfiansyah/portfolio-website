import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import Image from "next/image";
import { Fragment } from "react";
import { SiGithub } from "react-icons/si";
import { SectionReveals } from "@/components/section-reveals";
import { CvLink, SiteHeader } from "@/components/site-header";
import { ProjectGrid } from "@/components/project-grid";
import { GithubActivity } from "@/components/github-activity";
import { Tear, RaggedRule } from "@/components/tear";
import { SectionLabel } from "@/components/section-label";
import { ManifestoBand } from "@/components/manifesto-band";
import { Skills } from "@/components/skills";
import { Hero } from "@/components/hero";
import { ProjectMeta, TechStack } from "@/components/project-meta";
import { ProjectPending } from "@/components/project-pending";
import { ActionIcon, IconMapPin, IconPhone, IconLinkedInSimple } from "@/components/icons";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";
import { homeGraph } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";


const githubUrl = "https://github.com/RizkyAlfiansyah";
const location = "Denpasar, Bali, Indonesia";

export default async function HomePage({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const { experiences, background } = t;
  const projects = await getProjects(locale);

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">{t.skip}</a>
      <SiteHeader locale={locale} />

      <main id="main-content">
        <JsonLd data={homeGraph(locale)} />
        <SectionReveals />
        <Hero>
          <div className="shell grid gap-6 max-md:grid-rows-[auto_minmax(9rem,1fr)] max-md:self-stretch md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-12">
            <div className="relative z-10 flex min-w-0 flex-col gap-4 md:gap-6">
              <h1 className="hero-name sticker-text" aria-label="Rizky Alfiansyah">
                Rizky{" "}
                <span className="surname">
                  {Array.from("Alfiansyah", (letter, i) => (
                    <span key={i} aria-hidden="true" style={{
                      animationDuration: `${480 + (i * 3 % 5) * 20}ms`,
                      animationDelay: `-${i * 137}ms`
                    }}>{letter}</span>
                  ))}
                </span>
              </h1>
              <p className="role-line sticker-text -mt-1 md:-mt-2">Forward Deployed Engineer</p>
              <p className="max-w-xl text-lg leading-relaxed text-[var(--band-muted)] max-[380px]:text-base max-[380px]:leading-6">
                {t.hero}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CvLink locale={locale} location="hero" />
                <a className="hard-btn-ghost" href="#projects">{t.nav.projects}</a>
              </div>
            </div>
            <div className="relative min-w-0 max-md:[contain:size] md:h-[490px]">
              <div className="hero-portrait">
                <Image
                  src="/rizky.webp"
                  alt={t.portrait}
                  width={1255}
                  height={2048}
                  sizes="(min-width: 768px) 282px, (min-width: 640px) 242px, 208px"
                  preload
                />
              </div>
            </div>
          </div>
        </Hero>

        <Skills />

        <ManifestoBand locale={locale} />

        <section tabIndex={-1} id="experience" className="band-cream section-bg py-16 md:py-28">
          <div className="shell">
            <div className="text-center">
              <SectionLabel number="03">{t.career}</SectionLabel>
              <h2 className="ttl">{t.nav.experience}</h2>
            </div>
            <RaggedRule className="mb-10 mt-8" />
            <ol className="card-list grid gap-8 md:grid-cols-2 md:gap-10 md:pb-10">
              {experiences.map((job, index) => (
                <li key={job.company} className={!index ? "md:col-span-2" : index % 2 ? "" : "md:translate-y-10"}>
                  <article className={index ? "card" : "card grid gap-5 md:grid-cols-[0.9fr_1.35fr] md:gap-10"}>
                    <div className="space-y-2">
                      <div className="folio flex flex-wrap items-center gap-3">
                        <span aria-hidden="true" className="font-display text-3xl">0{index + 1}</span>
                        {!index && <span className="bg-accent-light px-2 py-1 text-ink-light">{t.current}</span>}
                        {job.period}
                      </div>
                      <h3 className="job-title">{job.role}</h3>
                      <p className="folio">{job.company}</p>
                    </div>
                    <ul className={`space-y-2.5 text-sm leading-relaxed text-[var(--band-muted)] ${index ? "mt-5 border-t border-[var(--band-line-soft)] pt-4" : "md:border-l md:border-[var(--band-line-soft)] md:pl-8"}`}>
                      {job.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="band-ink section-bg before-projects py-20 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell card-list grid items-start gap-8 lg:grid-cols-3 lg:gap-10">
            {background.map((item, index) => (
              <section id={item.id} key={item.id} className="card min-w-0 lg:even:mt-10 lg:last:mt-20">
                <SectionLabel number={`0${index + 4}`}>{item.label}</SectionLabel>
                <h2 className="ttl">{item.title}</h2>
                <p className="folio mt-3">{item.period}</p>
                <RaggedRule className="my-5" />
                <h3 className="job-title">{item.role}</h3>
                <p className="folio mt-2">{item.company}</p>
                {item.text && <p className="mt-4 text-sm leading-relaxed text-[var(--band-muted)]">{item.text}</p>}
              </section>
            ))}
          </div>
        </div>

        <section tabIndex={-1} id="projects" className="band-ink section-bg py-20 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <SectionLabel number="07">{t.portfolio}</SectionLabel>
            <h2 className="ttl">{t.nav.projects}</h2>
            <RaggedRule className="mb-8 mt-8" />
            {!projects.length && <p className="card">{t.empty} <a className="link" href="#contact">{t.samples}</a></p>}
            <ProjectGrid items={projects.map(({ slug, category }) => ({ slug, category }))}>
              {projects.map((project, index) => (
                <Fragment key={project.slug}>
                  <div className="project-cover relative aspect-[16/10] overflow-hidden">
                    {project.coverImage?.url ? (
                      <Image src={project.coverImage.url} alt={project.coverImage.alt || project.title} fill
                        sizes="(min-width: 1336px) 585px, (min-width: 768px) 44vw, 92vw" className="object-cover object-top" />
                    ) : (
                      <div aria-hidden="true" className="grid h-full place-content-center font-display text-8xl">
                        <span className="underline decoration-accent-light">{String(index + 1).padStart(2, "0")}</span>
                      </div>
                    )}
                    <ProjectPending />
                  </div>
                  <div className="space-y-4 p-5 lg:p-6">
                    <ProjectMeta locale={locale} project={project} />
                    <h3 id={`project-${index}`} className="font-display text-3xl leading-tight max-[350px]:text-2xl lg:text-4xl">
                      {project.title}
                    </h3>
                    <p className="max-w-prose leading-relaxed text-[var(--band-muted)]">{project.summary}</p>
                    <TechStack items={project.techStack} limit={4} />
                  </div>
                </Fragment>
              ))}
            </ProjectGrid>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </section>

        <section id="github" className="band-cream section-bg py-16 md:py-28">
          <div className="shell">
            <SectionLabel number="08">{t.code}</SectionLabel>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="ttl">{t.activity}</h2>
              <a className="link" href={githubUrl} target="_blank" rel="noreferrer"
                data-umami-event="contact_click" data-umami-event-channel="github" data-umami-event-locale={locale}>@RizkyAlfiansyah</a>
            </div>
            <RaggedRule className="mb-10 mt-8" />
            <GithubActivity username="RizkyAlfiansyah" />
          </div>
        </section>

        <section tabIndex={-1} id="contact" className="band-ink section-bg py-20 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <SectionLabel number="09">{t.inquiries}</SectionLabel>
            <h2 className="ttl">{t.nav.contact}</h2>
            <RaggedRule className="my-10" />
            <div className="card flex flex-wrap items-start justify-between gap-10">
              <div className="space-y-4">
                <a className="email-link" href="mailto:rizkkyaf@gmail.com"
                  data-umami-event="contact_click" data-umami-event-channel="email" data-umami-event-locale={locale}>rizkkyaf@gmail.com</a>
                <div className="flex items-center gap-3">
                  <IconPhone className="h-4 w-4" />
                  <a className="link" href="tel:+6282290139151"
                    data-umami-event="contact_click" data-umami-event-channel="other" data-umami-event-locale={locale}>+62 822-9013-9151</a>
                </div>
                <p className="flex items-center gap-3"><IconMapPin className="h-4 w-4" />{location}</p>
              </div>
              <div className="contact-actions flex flex-wrap gap-3 md:gap-4">
                <a className="sticker-link" href={new URL(t.homePath, siteUrl).href} title={t.website} aria-label={t.website}
                  data-umami-event="contact_click" data-umami-event-channel="other" data-umami-event-locale={locale}>
                  <span className="skill-tile"><ActionIcon name="external" /></span>
                </a>
                <a className="sticker-link" href="https://www.linkedin.com/in/rizkyalfnsyah" title="LinkedIn" aria-label="LinkedIn"
                  data-umami-event="contact_click" data-umami-event-channel="linkedin" data-umami-event-locale={locale}>
                  <span className="skill-tile"><IconLinkedInSimple className="size-5" /></span>
                </a>
                <a className="sticker-link" href={githubUrl} title="GitHub" aria-label="GitHub"
                  data-umami-event="contact_click" data-umami-event-channel="github" data-umami-event-locale={locale}>
                  <span className="skill-tile"><SiGithub aria-hidden className="size-6" /></span>
                </a>
                <CvLink locale={locale} location="contact" />
              </div>
            </div>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </section>
      </main>

      <footer className="band-cream">
        <div className="shell py-6">
          <p className="folio">© {new Date().getFullYear()} Rizky Alfiansyah</p>
        </div>
      </footer>
      <a className="icon-button back-top" href="#top" title={t.top} aria-label={t.top}
        data-umami-event="back_to_top" data-umami-event-locale={locale}>
        <ActionIcon name="up" />
      </a>
    </div>
  );
}
