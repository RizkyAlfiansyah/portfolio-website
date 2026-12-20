import Image from "next/image";
import Link from "next/link";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedThemeToggle } from "@/components/magicui/animated-theme-toggle";
import { GithubActivity } from "@/components/github-activity";
import { Tear, RaggedRule } from "@/components/tear";
import { SectionLabel, RevealHeading } from "@/components/section-label";
import { ManifestoBand } from "@/components/manifesto-band";
import { SkillIcon } from "@/components/skill-icon";
import { SkillsMarquee } from "@/components/skills-marquee";
import { ProjectMeta, TechStack } from "@/components/project-meta";
import { ProjectPending } from "@/components/project-pending";
import Lanyard from "@/components/lanyard";
import { ActionIcon, IconMapPin, IconPhone, IconLinkedInSimple } from "@/components/icons";
import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export const revalidate = 300;

const resumeUrl = process.env.NEXT_PUBLIC_CV_URL || "/cv-rizky-alfiansyah.pdf";
const githubUrl = "https://github.com/RizkyAlfiansyah";
const location = "Denpasar, Bali, Indonesia";
const typingTexts = ["Frontend Developer", "AI Integration Specialist"];

const experiences = [
  {
    role: "Frontend Developer",
    company: "Palm Code, Bali, Indonesia",
    period: "May 2023 – Present",
    highlights: [
      "Build and maintain web apps with React.js, Next.js, TypeScript and Tailwind CSS.",
      "Integrate LLM APIs, design prompts and parse structured responses to automate user workflows.",
      "Develop ERP finance screens for invoicing, expense tracking, financial reporting and transaction management.",
      "Review designs for accessibility and feasibility, then work with backend engineers to connect the screens to RESTful APIs."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Airestate, United States (Remote)",
    period: "March 2024 – June 2024",
    highlights: [
      "Built property search and browsing in Next.js and TypeScript, using Zustand to manage search state.",
      "Integrated a Webflow component library into the React frontend and styled it with Tailwind CSS.",
      "Connected listings from Airtable to an interactive Google map."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Kangean Energy Indonesia Ltd., Jakarta (Remote)",
    period: "August 2023 – March 2024",
    highlights: [
      "Set up the ERP frontend with React.js, Next.js, TypeScript and Tailwind CSS.",
      "Reviewed how staff would use each screen before turning the designs into responsive interfaces.",
      "Checked API specifications with backend developers and connected the ERP data."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Accelego Kreasi Digital, Jakarta (Remote)",
    period: "February 2023 – April 2023",
    highlights: [
      "Built reusable components with React.js, Next.js, Tailwind CSS and Ant Design.",
      "Reviewed UI designs and built responsive inventory screens.",
      "Checked API contracts against the documentation with backend engineers and integrated the endpoints."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "PT. Integrasi Inti Sinergi, Jakarta (Remote)",
    period: "April 2022 – April 2023",
    highlights: [
      "Built and maintained web applications with React.js, Next.js and Sass.",
      "Organized components and styles so the team could update features after launch.",
      "Worked with backend engineers to check API specifications and connect user flows."
    ]
  }
];

const background = [
  {
    id: "teaching",
    label: "Mentorship",
    title: "Teaching",
    role: "React.js Instructor (Part-Time)",
    company: "Superprof, Makassar (Remote)",
    period: "2022 – 2024",
    text: "I helped students set up React projects, design reusable components and debug their assignments. I wrote practice exercises for each student’s skill level."
  },
  {
    id: "internship",
    label: "Early work",
    title: "Internship",
    role: "Software Engineer Intern",
    company: "Dinas Pendidikan Sulawesi Selatan, Makassar",
    period: "December 2019 – January 2020",
    text: "I built a mobile attendance app with Kotlin and Firebase, checked the prototype against the department’s needs and fixed issues before rollout."
  },
  {
    id: "education",
    label: "Degree",
    title: "Education",
    role: "Bachelor of Informatics Engineering (Teknik Informatika)",
    company: "Hasanuddin University, Makassar",
    period: "August 2016 – June 2023"
  }
];

const skills = {
  "Frontend Development": [
    "React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS",
    "Sass", "Ant Design", "Bootstrap", "Webflow Component Integration"
  ],
  "AI & Workflow Automation": [
    "LLM API Integration", "Prompt Engineering", "Structured Response Parsing", "AI-Assisted Workflow Automation"
  ],
  "State Management & APIs": [
    "Zustand", "Redux", "RESTful API Integration", "Google Maps API", "Airtable API", "Firebase"
  ],
  "Other Technologies & Tools": [
    "Git", "Kotlin (Mobile)", "PHP", "Laravel", "Responsive Web Design", "UI/UX Design Validation"
  ]
};

function CvLink({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? "icon-button" : "hard-btn"} href={resumeUrl} download
      aria-label="Download CV" title="Download CV">
      <ActionIcon name="download" />
      {!compact && "CV"}
    </a>
  );
}

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="band-cream relative z-30 border-b-2 border-[var(--band-line)]">
        <div className="shell flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-3">
          <p className="folio flex-[1_1_9rem]">{location}</p>
          <nav aria-label="Primary" className="order-last flex w-full flex-wrap justify-between pt-2 md:order-none md:ml-auto md:w-auto md:gap-3 md:pt-0">
            {["Experience", "Skills", "Projects", "Contact"].map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`} className="nav-item">{label}</a>
            ))}
          </nav>
          <div className="flex gap-3">
            <CvLink compact />
            <AnimatedThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="band-cream relative pb-16 pt-10 md:pb-24 md:pt-16">
          <div className="shell grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-start md:gap-12">
            <div className="relative z-10 min-w-0 space-y-6">
              <h1 className="font-display text-[clamp(min(2.5rem,18vw),13vw,6rem)] uppercase leading-[0.96] tracking-[0.01em] md:text-[clamp(3rem,6.6vw,6rem)]">
                Rizky Alfiansyah
              </h1>
              <p className="font-display text-[clamp(1.75rem,7.6vw,3.75rem)] leading-none tracking-[0.02em] md:text-[clamp(2rem,4.1vw,3.75rem)]">
                <span className="role-line">{typingTexts[0]} &amp;</span>{" "}
                <span className="role-line decoration-accent-light underline decoration-4 underline-offset-4">{typingTexts[1]}</span>
              </p>
              <p className="max-w-xl text-lg leading-relaxed text-[var(--band-muted)]">
                I’m Ren, a frontend developer in Bali. I’ve spent 4+ years building fast, scalable
                web products with React, Next.js and TypeScript, including wedding apps, interactive
                maps and enterprise tools. To automate tasks with AI, I design prompts, call LLM
                APIs and parse structured responses.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <CvLink />
                <a className="hard-btn-ghost" href="#projects">Projects</a>
                <div className="stamp-seal ml-auto">
                  <span>Denpasar, Bali</span>
                  <span className="text-[var(--band-muted)]">Remote</span>
                </div>
              </div>
            </div>
            <Lanyard overflowPadding={48} className="h-[360px] min-w-0 sm:h-[420px] md:-mt-8 md:h-[490px]" />
          </div>
        </section>

        <ManifestoBand />

        <section id="experience" className="band-cream relative py-16 md:py-28">
          <div className="shell">
            <div className="text-center">
              <SectionLabel number="02">Career</SectionLabel>
              <RevealHeading className="ttl">Experience</RevealHeading>
            </div>
            <RaggedRule className="mb-10 mt-8" />
            <ol className="grid gap-8 md:grid-cols-2 md:gap-10 md:pb-10">
              {experiences.map((job, index) => (
                <li key={job.company} className={!index ? "md:col-span-2" : index % 2 ? "" : "md:translate-y-10"}>
                  <BlurFade>
                    <article className={index ? "card" : "card grid gap-5 md:grid-cols-[0.9fr_1.35fr] md:gap-10"}>
                      <div className="space-y-2">
                        <div className="folio flex flex-wrap items-center gap-3">
                          <span aria-hidden="true" className="font-display text-3xl">0{index + 1}</span>
                          {!index && <span className="bg-accent-light px-2 py-1 text-ink-light">Current</span>}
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
                  </BlurFade>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="band-ink relative py-20 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell grid items-start gap-8 lg:grid-cols-3 lg:gap-10">
            {background.map((item, index) => (
              <section id={item.id} key={item.id} className="card min-w-0 lg:even:mt-10 lg:last:mt-20">
                <SectionLabel number={`0${index + 3}`}>{item.label}</SectionLabel>
                <RevealHeading className="ttl">{item.title}</RevealHeading>
                <p className="folio mt-3">{item.period}</p>
                <RaggedRule className="my-5" />
                <h3 className="job-title">{item.role}</h3>
                <p className="folio mt-2">{item.company}</p>
                {item.text && <p className="mt-4 text-sm leading-relaxed text-[var(--band-muted)]">{item.text}</p>}
              </section>
            ))}
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </div>

        <section id="skills" className="band-cream py-16 md:py-28">
          <div className="shell mb-9 text-center">
            <SectionLabel number="06">Stack</SectionLabel>
            <RevealHeading className="ttl">Skills</RevealHeading>
          </div>
          <SkillsMarquee skills={Object.values(skills).flat()} />
          <div className="shell mt-8 divide-y divide-[var(--band-line-soft)]">
            {Object.entries(skills).map(([category, items]) => (
              <section key={category} className="grid gap-4 py-6 md:grid-cols-[1fr_1.6fr] md:gap-10">
                <h3 className="job-title">{category}</h3>
                <ul className="flex min-w-0 flex-wrap items-start gap-2.5">
                  {items.map((item) => (
                    <li key={item} className="chip">
                      <SkillIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section id="projects" className="band-ink relative py-20 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <SectionLabel number="07">Portfolio</SectionLabel>
            <RevealHeading className="ttl">Projects</RevealHeading>
            <RaggedRule className="mb-10 mt-8 md:mb-16" />
            {!projects.length && <p>No projects are published yet. <a className="link" href="#contact">Contact me for work samples</a></p>}
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 md:pb-12 lg:gap-x-14">
              {projects.map((project, index) => (
                <article key={project.slug} className="min-w-0 md:even:translate-y-12">
                  <Link href={`/projects/${encodeURIComponent(project.slug)}`} className="group block space-y-4">
                    <div className="project-frame relative mb-6 aspect-[16/10] overflow-hidden bg-[var(--band-surface)]">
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
                    <ProjectMeta project={project} />
                    <h3 className="font-display text-4xl leading-none tracking-wide decoration-accent-light underline-offset-4 group-hover:underline lg:text-5xl">
                      {project.title}
                    </h3>
                    <p className="max-w-prose leading-relaxed text-[var(--band-muted)]">{project.summary}</p>
                    <TechStack items={project.techStack} limit={4} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </section>

        <section id="github" className="band-cream py-16 md:py-28">
          <div className="shell">
            <SectionLabel number="08">Code</SectionLabel>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <RevealHeading className="ttl">GitHub Activity</RevealHeading>
              <a className="link" href={githubUrl} target="_blank" rel="noreferrer">@RizkyAlfiansyah</a>
            </div>
            <RaggedRule className="mb-10 mt-8" />
            <GithubActivity username="RizkyAlfiansyah" />
          </div>
        </section>

        <section id="contact" className="band-ink relative py-20 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <SectionLabel number="09">Inquiries</SectionLabel>
            <RevealHeading className="ttl">Contact</RevealHeading>
            <RaggedRule className="my-10" />
            <div className="flex flex-wrap items-start justify-between gap-10">
              <div className="space-y-4">
                <a className="email-link" href="mailto:rizkkyaf@gmail.com">rizkkyaf@gmail.com</a>
                <div className="flex items-center gap-3">
                  <IconPhone className="h-4 w-4" />
                  <a className="link" href="tel:+6282290139151">+62 822-9013-9151</a>
                </div>
                <p className="flex items-center gap-3"><IconMapPin className="h-4 w-4" />{location}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a className="icon-button" href={siteUrl.href} title="Rencraft website" aria-label="Rencraft website"><ActionIcon name="external" /></a>
                <a className="icon-button" href="https://www.linkedin.com/in/rizkyalfnsyah" title="LinkedIn" aria-label="LinkedIn"><IconLinkedInSimple className="h-5 w-5" /></a>
                <a className="icon-button" href={githubUrl} title="GitHub" aria-label="GitHub"><ActionIcon name="code" /></a>
                <CvLink />
              </div>
            </div>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </section>
      </main>

      <footer className="band-cream">
        <div className="shell flex items-center justify-between gap-4 py-6">
          <p className="folio">© {new Date().getFullYear()} Rizky Alfiansyah</p>
          <a className="icon-button" href="#top" title="Back to top" aria-label="Back to top"><ActionIcon name="up" /></a>
        </div>
      </footer>
    </div>
  );
}
