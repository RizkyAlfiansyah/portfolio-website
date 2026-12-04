import Image from "next/image";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedThemeToggle } from "@/components/magicui/animated-theme-toggle";
import { IconCloudTheme } from "@/components/icon-cloud-theme";
import { MorphingText } from "@/components/magicui/morphing-text";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import { SkillIcon } from "@/components/skill-icon";
import { GithubActivity } from "@/components/github-activity";
import { Tear, RaggedRule } from "@/components/tear";
import { SectionLabel, RevealHeading } from "@/components/section-label";
import { ManifestoBand } from "@/components/manifesto-band";
import { SkillsMarquee } from "@/components/skills-marquee";
import { ModalKeyHandler } from "@/components/modal-key-handler";
import Lanyard from "@/components/lanyard";
import {
  IconMail,
  IconMapPin,
  IconPhone,
  IconInstagram,
  IconThreads,
  IconFacebook,
  IconLinkedInSimple
} from "@/components/icons";

const contact = {
  address: "Ubung Kaja, Denpasar Utara, Denpasar, Bali, Indonesia",
  phone: "+62 822-9013-9151",
  email: "rizkkyaf@gmail.com"
};

const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

const socialLinks = [
  { name: "Instagram", icon: IconInstagram, href: "https://www.instagram.com/rizkyalfnsyah/" },
  { name: "Threads", icon: IconThreads, href: "https://www.threads.com/@rizkyalfnsyah" },
  { name: "LinkedIn", icon: IconLinkedInSimple, href: "https://www.linkedin.com/in/rizkyalfnsyah/" },
  { name: "Facebook", icon: IconFacebook, href: "https://www.facebook.com/rizkyalfnsyah/" }
];

const experiences = [
  {
    role: "MID - Frontend Developer",
    company: "Palm Code, Bali",
    period: "May 2023 - Present",
    highlights: [
      "Reviewed and validated UI/UX designs before building them into web applications.",
      "Integrated RESTful APIs with backend engineers in line with project documentation.",
      "Structured frontend codebases using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Built LLM API integrations covering prompt engineering, response parsing, and workflow automation."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Airestate, USA (Remote)",
    period: "March 2024 - June 2024",
    highlights: [
      "Built a real estate platform similar to Airbnb.",
      "Initiated codebase using React.js, Tailwind CSS, Next.js, TypeScript, and Zustand.",
      "Integrated Webflow component library into the Next.js app.",
      "Integrated Google Maps API and Airtable API."
    ]
  },
  {
    role: "Freelance Frontend Web Developer",
    company: "Kangean Energy Indonesia Ltd., Jakarta (Remote)",
    period: "August 2023 - March 2024",
    highlights: [
      "Reviewed the ERP design and built it into a working application.",
      "Initiated codebase using React.js, Tailwind CSS, Next.js, and TypeScript."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "Accelego Kreasi Digital, Jakarta (Remote)",
    period: "March 2023 - April 2023",
    highlights: [
      "Built an ERP inventory system for their product.",
      "Implemented inventory management interfaces and workflows."
    ]
  },
  {
    role: "Frontend Web Developer",
    company: "PT. Integrasi Inti Sinergi, Jakarta (Remote)",
    period: "April 2022 - March 2023",
    highlights: [
      "Reviewed UI designs and built them into working web applications.",
      "Integrated backend APIs based on project documentation.",
      "Set up frontend codebases with React.js, Sass, and Next.js.",
      "Maintained shipped applications and prioritized ongoing tasks.",
      "Solved technical issues both independently and with the team."
    ]
  }
];

const teaching = {
  role: "React.js Instructor",
  company: "Superprof.co.id (Remote)",
  period: "2022 - 2024",
  highlights: [
    "Taught fundamentals of React.js.",
    "Provided tasks and guidance to clients.",
    "Explained how to start a React.js project.",
    "Helped clients solve task problems."
  ]
};

const internship = {
  role: "Software Engineer Intern",
  company: "Dinas Pendidikan Sulawesi Selatan, Makassar",
  period: "December 2019 - January 2020",
  highlights: [
    "Designed software device solutions to solve client problems.",
    "Checked eligibility software prototypes.",
    "Modified existing codebases.",
    "Developed a mobile presence app.",
    "Initiated codebase using Kotlin and Firebase."
  ]
};

const education = [
  {
    degree: "Bachelor",
    school: "Hasanuddin University, Makassar"
  }
];

const projects = [
  {
    name: "ERP Inventory System",
    type: "Web Application",
    is_private: true,
    company: "Accelego Kreasi Digital",
    description: "Built ERP inventory flows with responsive UI and data management dashboards.",
    image: "/portfolio/ysl_inventory_accelego.png",
    url: "#"
  },
  {
    name: "Real Estate Platform",
    type: "Web Application",
    is_private: false,
    company: "Airestate",
    description: "Full-stack property search experience integrating maps, listings, and booking flows.",
    image: "/portfolio/airestate.png",
    url: "https://airestate.io"
  },
  {
    name: "Personal Portfolio",
    type: "Web Application",
    is_private: false,
    company: "Self",
    description: "Personal portfolio site presenting projects, experience, and contact details.",
    image: "/portfolio/portfolio.png",
    url: "#"
  },
  {
    name: "Attendance Management System",
    type: "Mobile Application",
    is_private: true,
    company: "Dinas Pendidikan",
    description: "Attendance management system with responsive UI and data management dashboards.",
    image: "/portfolio/attendance.jpg",
    url: "#"
  },
  {
    name: "Actehair",
    type: "Web Application",
    is_private: false,
    company: "Freelance",
    description: "Product landing page for a hair serum with responsive layout and shopping flow.",
    image: "/portfolio/actehair.png",
    url: "https://actehair.vercel.app"
  },
  {
    name: "E-Procurement System",
    type: "Web Application",
    is_private: true,
    company: "Freelance",
    description: "E-procurement system with responsive UI and data management dashboards.",
    image: "/portfolio/e_procurement_kangean.png",
    url: "#"
  }
];

const slugs = [
  "typescript",
  "javascript",
  "dart",
  "java",
  "react",
  "flutter",
  "android",
  "html5",
  "css",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonaws",
  "postgresql",
  "firebase",
  "nginx",
  "vercel",
  "testinglibrary",
  "jest",
  "cypress",
  "docker",
  "git",
  "jira",
  "github",
  "gitlab",
  "visualstudiocode",
  "androidstudio",
  "sonarqube",
  "figma",
  "tailwindcss",
  "sass",
  "zustand",
  "tanstack",
  "tanstackquery",
  "tanstackform",
  "googlemaps",
  "airtable",
  "webflow",
  "kotlin",
  "instagram",
  "threads",
  "linkedin",
  "facebook",
  "claude",
  "googlegemini",
  "cursor",
  "antigravity",
  "opencode",
  "trae",
  "coolify"
];

const slugSet = new Set(slugs);

const primarySkills = [
  { name: "HTML", slug: "html5", fallbackLabel: "HT" },
  { name: "CSS", slug: "css3", fallbackLabel: "CSS" },
  { name: "JavaScript", slug: "javascript" },
  { name: "React.js", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "TypeScript", slug: "typescript" }
].map((item) => ({ ...item, slug: slugSet.has(item.slug) ? item.slug : null }));

const secondarySkills = [
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Sass", slug: "sass" },
  { name: "Zustand", slug: "zustand", fallbackLabel: "Z" },
  { name: "TanStack Query", slug: "tanstack" },
  { name: "TanStack Form", slug: "tanstack" },
  { name: "REST API Integration", slug: null },
  { name: "Google Maps API", slug: "googlemaps" },
  { name: "Airtable API", slug: "airtable" },
  { name: "Webflow Components", slug: "webflow" },
  { name: "Kotlin", slug: "kotlin" },
  { name: "Firebase", slug: "firebase" },
  { name: "Claude AI", slug: "calude" },
  { name: "Gemini", slug: "googlegemini" },
  { name: "Cursor", slug: "cursor" },
  { name: "Antigravity", slug: null },
  { name: "Opencode", slug: null },
  { name: "Trae", slug: null },
  { name: "Coolify", slug: "coolify" }
].map((item) => (item.slug && !slugSet.has(item.slug) ? { ...item, slug: null } : item));

const iconCloudSlugs = Array.from(
  new Set(
    [...primarySkills, ...secondarySkills]
      .map((item) => item.slug)
      .filter((slug): slug is string => Boolean(slug))
  )
);

const marqueeSkills = [...primarySkills, ...secondarySkills].map((item) => item.name);

const typingTexts = [
  "Frontend - React & Next",
  "Responsive web UI"
];

const nameMorphs = ["Rizky Alfiansyah (Ren)", "Frontend Developer"];

export default function HomePage() {
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL || "#";
  const phoneHref = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;
  const [leadExperience, ...priorExperiences] = experiences;

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ModalKeyHandler />

      <header className="band-cream relative z-30 border-b-2 border-[var(--band-line)]">
        <div className="shell flex items-center justify-between gap-4 py-3">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--band-muted)]">
            Denpasar, Bali / Remote
          </p>
          <div className="flex items-center gap-3">
            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center px-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--band-ink)] transition-colors hover:bg-accent-light hover:text-[#1a1a1a]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <AnimatedThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* HERO - CREAM BAND */}
        <section className="band-cream relative pb-16 pt-10 md:pb-24 md:pt-16">
          <div className="shell">
            <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-start md:gap-12">
              <BlurFade className="relative z-10 min-w-0">
                <div className="space-y-6">
                  <h1 className="font-display text-[clamp(2.25rem,8vw,5.75rem)] uppercase leading-[0.94] tracking-[0.02em] text-[var(--band-ink)]">
                    <MorphingText
                      texts={nameMorphs}
                      className="whitespace-nowrap"
                      intervalMs={4200}
                      morphMs={5000}
                      pauseMs={1000}
                    />
                  </h1>

                  <p className="max-w-full overflow-hidden font-mono text-xs uppercase tracking-[0.14em] text-[var(--band-ink)] dark:text-accent-dark sm:text-sm sm:tracking-[0.22em]">
                    <TypingAnimation
                      texts={typingTexts}
                      className="whitespace-nowrap"
                      durationMs={2600}
                      pauseMs={1800}
                    />
                  </p>

                  <h2 className="border-l-4 border-accent-light pl-4 font-display text-3xl uppercase leading-[0.98] tracking-[0.02em] text-[var(--band-ink)] sm:text-4xl md:text-5xl">
                    React, Next.js &amp; TypeScript for web apps and ERP.
                  </h2>

                  <p className="max-w-xl text-base leading-relaxed text-[var(--band-muted)]">
                    Frontend developer building responsive web applications, ERP systems, and data dashboards with
                    React, Next.js, and TypeScript. I turn UI designs into structured codebases, integrate REST and LLM
                    APIs, and work with remote teams from Denpasar, Bali.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      className="hard-btn"
                      href={resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download CV
                    </a>
                    <a className="hard-btn-ghost" href="#projects">
                      View Projects
                    </a>
                    <div className="stamp-seal sm:ml-auto">
                      <span>Denpasar, Bali</span>
                      <span className="text-[var(--band-muted)]">Remote Available</span>
                    </div>
                  </div>
                </div>
              </BlurFade>

              <div className="relative z-0 min-w-0">
                <Lanyard
                  overflowPadding={48}
                  className="h-[360px] w-full sm:h-[420px] md:-mt-8 md:h-[490px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* MANIFESTO - INK BAND WITH TOP & BOTTOM TEARS */}
        <ManifestoBand />

        {/* EXPERIENCE - CREAM BAND WITH STAGGERED TIMELINE CARDS */}
        <section id="experience" className="band-cream relative py-20 md:py-28">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <SectionLabel number="02">Career</SectionLabel>
              <RevealHeading as="h2" className="ttl">
                Experience
              </RevealHeading>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[var(--band-muted)]">
                2022 - Present / Production web apps, ERP &amp; remote teams
              </p>
            </div>

            <RaggedRule className="mb-12 mt-10 md:mb-16" />

            {/* Lead current role spans full width for clear visual hierarchy */}
            <BlurFade>
              <article className="card relative overflow-hidden border-t-4 border-t-accent-light">
                <div className="grid gap-6 md:grid-cols-[0.9fr_1.35fr] md:items-start md:gap-10">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-4xl leading-none text-accent-light" aria-hidden="true">
                        01
                      </span>
                      <span className="border-2 border-[var(--band-line)] bg-accent-light px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1a1a1a]">
                        Current
                      </span>
                    </div>
                    <h3 className="pt-1 font-display text-3xl uppercase leading-tight tracking-[0.03em] text-[var(--band-ink)] sm:text-4xl">
                      {leadExperience.role}
                    </h3>
                    <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--band-ink)]">
                      {leadExperience.period}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--band-muted)]">
                      {leadExperience.company}
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--band-muted)] md:border-l-2 md:border-[var(--band-line-soft)] md:pl-8">
                    {leadExperience.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </BlurFade>

            {/* Staggered / offset 2-column career timeline */}
            <div className="relative mt-10 md:mt-14 md:pb-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 bg-[var(--band-line-soft)] md:block"
              />
              <ol className="grid gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
                {priorExperiences.map((experience, index) => {
                  const number = String(index + 2).padStart(2, "0");
                  const isOffset = index % 2 === 1;
                  return (
                    <li
                      key={`${experience.company}-${experience.period}`}
                      className={isOffset ? "md:translate-y-10" : undefined}
                    >
                      <BlurFade delay={index * 60}>
                        <article className="card h-full">
                          <div className="flex items-baseline justify-between gap-4 border-b-2 border-[var(--band-line-soft)] pb-3">
                            <span
                              className="font-display text-3xl leading-none text-[var(--band-muted)]"
                              aria-hidden="true"
                            >
                              {number}
                            </span>
                            <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--band-ink)]">
                              {experience.period}
                            </p>
                          </div>
                          <h3 className="mt-4 font-display text-2xl uppercase leading-tight tracking-[0.03em] text-[var(--band-ink)] sm:text-3xl">
                            {experience.role}
                          </h3>
                          <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-[var(--band-muted)]">
                            {experience.company}
                          </p>
                          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--band-muted)]">
                            {experience.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </article>
                      </BlurFade>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        {/* BACKGROUND: TEACHING, INTERNSHIP & EDUCATION - INK BAND WITH TEARS */}
        <div className="band-ink relative py-24 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-3 lg:items-start lg:gap-10">
              <section id="teaching" className="card">
                <BlurFade>
                  <SectionLabel number="03">Mentorship</SectionLabel>
                  <RevealHeading as="h2" className="ttl text-[clamp(2.5rem,3.6vw,3.5rem)]">
                    Teaching
                  </RevealHeading>
                  <p className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--band-ink)]">
                    {teaching.period}
                  </p>
                  <RaggedRule className="my-5" />
                  <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em] text-[var(--band-ink)]">
                    {teaching.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-[var(--band-muted)]">
                    {teaching.company}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--band-muted)]">
                    {teaching.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </BlurFade>
              </section>

              <section id="internship" className="card lg:mt-10">
                <BlurFade delay={60}>
                  <SectionLabel number="04">Early Work</SectionLabel>
                  <RevealHeading as="h2" className="ttl text-[clamp(2.5rem,3.6vw,3.5rem)]">
                    Internship
                  </RevealHeading>
                  <p className="mt-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--band-ink)]">
                    {internship.period}
                  </p>
                  <RaggedRule className="my-5" />
                  <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em] text-[var(--band-ink)]">
                    {internship.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-[var(--band-muted)]">
                    {internship.company}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--band-muted)]">
                    {internship.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </BlurFade>
              </section>

              <section id="education" className="card lg:mt-20">
                <BlurFade delay={120}>
                  <SectionLabel number="05">Degree</SectionLabel>
                  <RevealHeading as="h2" className="ttl text-[clamp(2.5rem,3.6vw,3.5rem)]">
                    Education
                  </RevealHeading>
                  <RaggedRule className="my-5" />
                  {education.map((item) => (
                    <div key={item.school} className="space-y-2">
                      <h3 className="font-display text-3xl uppercase leading-tight tracking-[0.03em] text-[var(--band-ink)]">
                        {item.degree}
                      </h3>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--band-muted)]">
                        {item.school}
                      </p>
                    </div>
                  ))}
                </BlurFade>
              </section>
            </div>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </div>

        {/* SKILLS - FULL-WIDTH CREAM BAND WITH MARQUEE + 3D ICON CLOUD */}
        <section id="skills" className="band-cream relative py-20 md:py-28">
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <SectionLabel number="06">Stack</SectionLabel>
              <RevealHeading as="h2" className="ttl">
                Skills
              </RevealHeading>
            </div>
          </div>

          {/* Full-width marquee strip */}
          <div className="mt-10 md:mt-12">
            <SkillsMarquee skills={marqueeSkills} />
          </div>

          <div className="shell mt-12 md:mt-16">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
              <BlurFade>
                <div className="card">
                  <div className="flex items-center justify-between border-b-2 border-[var(--band-line-soft)] pb-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--band-muted)]">
                    <span>Stack Cloud</span>
                    <span>Drag to rotate</span>
                  </div>
                  <div className="mx-auto mt-5 aspect-square w-full max-w-[300px] sm:max-w-[360px]">
                    <IconCloudTheme slugs={iconCloudSlugs} className="h-full w-full" />
                  </div>
                </div>
              </BlurFade>

              <BlurFade delay={60}>
                <div className="space-y-8">
                  <div>
                    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--band-ink)]">
                      Core Stack
                    </h3>
                    <RaggedRule className="mb-5 mt-2" />
                    <ul className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
                      {primarySkills.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center gap-2.5 border-2 border-[var(--band-line)] bg-[var(--band-surface)] px-3.5 py-3 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--band-ink)] shadow-stamp-sm"
                        >
                          <SkillIcon
                            name={item.name}
                            slug={item.slug}
                            size={16}
                            className="h-4 w-4 shrink-0"
                            fallbackLabel={item.fallbackLabel}
                          />
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--band-ink)]">
                      Supporting Tools
                    </h3>
                    <RaggedRule className="mb-5 mt-2" />
                    <div className="flex flex-wrap gap-2.5">
                      {secondarySkills.map((item) => (
                        <span key={item.name} className="chip">
                          <SkillIcon
                            name={item.name}
                            slug={item.slug}
                            size={16}
                            className="h-4 w-4 shrink-0"
                            fallbackLabel={item.fallbackLabel}
                          />
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </BlurFade>
            </div>
          </div>
        </section>

        {/* PROJECTS - INK BAND WITH TEARS & OFFSET STAGGERED 2-COL GRID */}
        <section id="projects" className="band-ink relative py-24 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <SectionLabel number="07">Portfolio</SectionLabel>
                <RevealHeading as="h2" className="ttl">
                  Projects
                </RevealHeading>
              </div>
              <p className="max-w-xs font-mono text-xs uppercase tracking-[0.14em] text-[var(--band-muted)] md:text-right">
                Public &amp; private client work
              </p>
            </div>

            <RaggedRule className="mb-12 mt-8 md:mb-16" />

            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:gap-x-14 md:pb-12">
              {projects.map((project, idx) => {
                const isOffset = idx % 2 === 1;
                const inner = (
                  <>
                    <div className="project-frame relative aspect-[16/10] overflow-hidden bg-[var(--band-surface)]">
                      <Image
                        src={project.image}
                        alt={project.name}
                        width={900}
                        height={562}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span
                        className={
                          project.is_private
                            ? "absolute right-2.5 top-2.5 border-2 border-[#f0ede8] bg-[#1a1a1a] px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#f0ede8]"
                            : "absolute right-2.5 top-2.5 border-2 border-[#1a1a1a] bg-[#e06d2d] px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1a1a1a]"
                        }
                      >
                        {project.is_private ? "Private" : "Live"}
                      </span>
                    </div>
                    <div className="mt-5 space-y-2">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--band-muted)]">
                        {project.company} / {project.type}
                      </p>
                      <h3 className="font-display text-3xl uppercase leading-tight tracking-[0.03em] text-[var(--band-ink)] decoration-accent-light decoration-2 underline-offset-4 group-hover:underline md:text-4xl">
                        {project.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--band-muted)]">
                        {project.description}
                      </p>
                    </div>
                  </>
                );

                return (
                  <article
                    key={project.name}
                    className={isOffset ? "md:translate-y-12" : undefined}
                  >
                    <BlurFade delay={idx * 50}>
                      {project.is_private ? (
                        <a href="#private-project-modal" className="group block">
                          {inner}
                        </a>
                      ) : (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group block"
                        >
                          {inner}
                        </a>
                      )}
                    </BlurFade>
                  </article>
                );
              })}
            </div>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </section>

        {/* PRIVATE PROJECT MODAL */}
        <div
          id="private-project-modal"
          className="invisible pointer-events-none fixed inset-0 z-50 opacity-0 transition-opacity duration-200 [&:target]:visible [&:target]:pointer-events-auto [&:target]:opacity-100"
        >
          <a
            href="#projects"
            aria-label="Close private project modal"
            className="absolute inset-0 block bg-black/75"
          />
          <div className="relative z-10 flex min-h-full items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="private-modal-title"
              className="band-cream card w-full max-w-md border-[var(--band-ink)]"
            >
              <p className="inline-block border-b-2 border-accent-light pb-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[var(--band-ink)]">
                Private Project
              </p>
              <h3
                id="private-modal-title"
                className="mt-4 font-display text-3xl uppercase tracking-[0.03em] text-[var(--band-ink)]"
              >
                Website URL Unavailable
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--band-muted)]">
                This project is under a confidentiality agreement, so the live URL and access details cannot be
                shared publicly. If you&apos;d like to review the work, I can provide a private walkthrough, screenshots,
                and technical details on request.
              </p>
              <div className="mt-6">
                <a href="#projects" className="hard-btn">
                  Close
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* GITHUB ACTIVITY - CREAM BAND */}
        <section id="github" className="band-cream relative py-20 md:py-28">
          <div className="shell">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <SectionLabel number="08">Code</SectionLabel>
                <RevealHeading as="h2" className="ttl">
                  GitHub Activity
                </RevealHeading>
              </div>
              <a
                className="link"
                href="https://github.com/RizkyAlfiansyah"
                target="_blank"
                rel="noreferrer"
              >
                @RizkyAlfiansyah
              </a>
            </div>

            <RaggedRule className="mb-10 mt-8" />

            <BlurFade>
              <GithubActivity username="RizkyAlfiansyah" />
            </BlurFade>
          </div>
        </section>

        {/* CONTACT - INK BAND WITH TEARS */}
        <section id="contact" className="band-ink relative py-24 md:py-36">
          <Tear position="top" fill="var(--band-cream-bg)" />
          <div className="shell">
            <div className="mx-auto max-w-3xl text-center">
              <SectionLabel number="09">Inquiries</SectionLabel>
              <RevealHeading as="h2" className="ttl">
                Contact
              </RevealHeading>
            </div>

            <RaggedRule className="my-10 md:my-14" />

            <BlurFade>
              <div className="grid gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-start md:gap-14">
                <div className="space-y-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--band-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-flex min-h-[44px] items-center break-all font-display text-4xl uppercase tracking-[0.03em] text-[var(--band-ink)] underline decoration-accent-light decoration-4 underline-offset-4 transition-colors hover:bg-accent-light hover:text-[#1a1a1a] sm:text-5xl"
                    >
                      {contact.email}
                    </a>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <IconPhone className="h-4 w-4 shrink-0 text-[var(--band-muted)]" aria-hidden="true" />
                      <a
                        href={phoneHref}
                        className="inline-flex min-h-[44px] items-center font-mono text-sm text-[var(--band-ink)] underline decoration-accent-light decoration-2 underline-offset-4 transition-colors hover:bg-accent-light hover:text-[#1a1a1a]"
                      >
                        {contact.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-3">
                      <IconMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--band-muted)]" aria-hidden="true" />
                      <p className="leading-relaxed text-[var(--band-muted)]">{contact.address}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a className="hard-btn" href={`mailto:${contact.email}`}>
                      <IconMail className="h-4 w-4" aria-hidden="true" />
                      Email Me
                    </a>
                    <a
                      className="chip-action"
                      href={resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download CV
                    </a>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[var(--band-muted)]">
                    Social
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          className="chip-action"
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {social.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </BlurFade>
          </div>
          <Tear position="bottom" fill="var(--band-cream-bg)" />
        </section>
      </main>

      <footer className="band-cream">
        <div className="shell flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-xs uppercase tracking-[0.14em] text-[var(--band-muted)]">
          <p>(c) {new Date().getFullYear()} Rizky Alfiansyah. Built with Next.js.</p>
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center px-2 text-[var(--band-ink)] underline decoration-accent-light decoration-2 underline-offset-4 transition-colors hover:bg-accent-light hover:text-[#1a1a1a]"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
