import Image from "next/image";
import { BlurFade } from "@/components/magicui/blur-fade";
import { AnimatedThemeToggle } from "@/components/magicui/animated-theme-toggle";
import { IconCloudTheme } from "@/components/icon-cloud-theme";
import { MorphingText } from "@/components/magicui/morphing-text";
import { TypingAnimation } from "@/components/magicui/typing-animation";
import { SkillIcon } from "@/components/skill-icon";
import { GithubActivity } from "@/components/github-activity";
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

  return (
    <div id="top" className="min-h-screen overflow-x-hidden">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="relative z-30 border-b-2 border-line-light bg-base-light dark:border-line-dark dark:bg-base-dark">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
            Denpasar, Bali / Remote
          </p>
          <div className="flex items-center gap-3">
            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center px-3 font-mono text-xs uppercase tracking-[0.14em] text-ink-light transition-colors hover:bg-accent-light hover:text-[#1a1a1a] dark:text-ink-dark dark:hover:bg-accent-dark dark:hover:text-[#1a1a1a]"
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
        <section className="mx-auto max-w-5xl px-4 pb-12 pt-8 sm:px-6 md:pb-16 md:pt-14 lg:px-8">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start md:gap-10">
            <BlurFade className="relative z-10 min-w-0">
              <div className="space-y-6">
                <h1 className="font-display text-[clamp(2.125rem,8.4vw,5.5rem)] uppercase leading-[0.94] tracking-[0.02em] text-ink-light dark:text-ink-dark">
                  <MorphingText
                    texts={nameMorphs}
                    className="whitespace-nowrap"
                    intervalMs={4200}
                    morphMs={5000}
                    pauseMs={1000}
                  />
                </h1>

                <p className="max-w-full overflow-hidden font-mono text-xs uppercase tracking-[0.14em] text-ink-light dark:text-accent-dark sm:text-sm sm:tracking-[0.22em]">
                  <TypingAnimation
                    texts={typingTexts}
                    className="whitespace-nowrap"
                    durationMs={2600}
                    pauseMs={1800}
                  />
                </p>

                <h2 className="border-l-4 border-accent-light pl-4 font-display text-3xl uppercase leading-[0.98] tracking-[0.02em] text-ink-light dark:border-accent-dark dark:text-ink-dark sm:text-4xl md:text-5xl">
                  React, Next.js &amp; TypeScript for web apps and ERP.
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-muted-light dark:text-muted-dark">
                  Frontend developer building responsive web applications, ERP systems, and data dashboards with React,
                  Next.js, and TypeScript. I turn UI designs into structured codebases, integrate REST and LLM APIs,
                  and work with remote teams from Denpasar, Bali.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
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
                    <span className="text-muted-light dark:text-muted-dark">Remote Available</span>
                  </div>
                </div>
              </div>
            </BlurFade>

            <div className="relative z-0 min-w-0">
              <Lanyard overflowPadding={48} className="h-[360px] w-full sm:h-[420px] md:-mt-8 md:h-[480px]" />
            </div>
          </div>
        </section>

        <div className="marquee py-3.5" aria-label="Skills overview">
          <div className="marquee-track">
            <div className="flex shrink-0 items-center">
              {marqueeSkills.map((skill) => (
                <span
                  key={`a-${skill}`}
                  className="inline-flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-[0.06em] text-ink-light dark:text-ink-dark md:text-3xl"
                >
                  {skill}
                  <span
                    className="inline-block h-2 w-2 shrink-0 bg-accent-light dark:bg-accent-dark"
                    aria-hidden="true"
                  />
                </span>
              ))}
            </div>
            <div className="flex shrink-0 items-center" aria-hidden="true">
              {marqueeSkills.map((skill) => (
                <span
                  key={`b-${skill}`}
                  className="inline-flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-[0.06em] text-ink-light dark:text-ink-dark md:text-3xl"
                >
                  {skill}
                  <span className="inline-block h-2 w-2 shrink-0 bg-accent-light dark:bg-accent-dark" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <section id="experience" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="border-b-2 border-line-light pb-5 dark:border-line-dark">
            <p className="badge">Career</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
              <h2 className="font-display text-5xl uppercase leading-none tracking-[0.02em] sm:text-6xl md:text-7xl">
                Experience
              </h2>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
                2022 - Present
              </p>
            </div>
          </div>

          <ol className="divide-y divide-line-light/20 dark:divide-line-dark">
            {experiences.map((experience, index) => (
              <li key={`${experience.company}-${experience.period}`}>
                <BlurFade delay={index * 50}>
                  <div className="grid gap-3 py-7 md:grid-cols-[220px_1fr] md:gap-8 md:py-9">
                    <div className="space-y-1">
                      <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-light dark:text-accent-dark">
                        {experience.period}
                      </p>
                      <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted-light dark:text-muted-dark">
                        {experience.company}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em] sm:text-3xl">
                        {experience.role}
                      </h3>
                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                        {experience.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light dark:bg-accent-dark"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </BlurFade>
              </li>
            ))}
          </ol>
        </section>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-line-light/20 border-y-2 border-line-light dark:divide-line-dark dark:border-line-dark">
            <section id="teaching" className="py-8 md:py-10">
              <BlurFade>
                <div className="grid gap-4 md:grid-cols-[200px_1fr_1.15fr] md:items-start md:gap-8">
                  <div>
                    <p className="badge">Mentorship</p>
                    <h2 className="mt-2 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
                      Teaching
                    </h2>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-light dark:text-accent-dark">
                      {teaching.period}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em]">
                      {teaching.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-muted-light dark:text-muted-dark">
                      {teaching.company}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                    {teaching.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light dark:bg-accent-dark"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </BlurFade>
            </section>

            <section id="internship" className="py-8 md:py-10">
              <BlurFade>
                <div className="grid gap-4 md:grid-cols-[200px_1fr_1.15fr] md:items-start md:gap-8">
                  <div>
                    <p className="badge">Early Work</p>
                    <h2 className="mt-2 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
                      Internship
                    </h2>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-light dark:text-accent-dark">
                      {internship.period}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em]">
                      {internship.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-muted-light dark:text-muted-dark">
                      {internship.company}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                    {internship.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent-light dark:bg-accent-dark"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </BlurFade>
            </section>

            <section id="education" className="py-8 md:py-10">
              <BlurFade>
                {education.map((item) => (
                  <div
                    key={item.school}
                    className="grid gap-4 md:grid-cols-[200px_1fr_1.15fr] md:items-baseline md:gap-8"
                  >
                    <div>
                      <p className="badge">Degree</p>
                      <h2 className="mt-2 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
                        Education
                      </h2>
                    </div>
                    <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em]">
                      {item.degree}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                      {item.school}
                    </p>
                  </div>
                ))}
              </BlurFade>
            </section>
          </div>
        </div>

        <section id="skills" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <p className="badge">Stack</p>
          <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-[0.02em] sm:text-6xl md:text-7xl">
            Skills
          </h2>

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <BlurFade>
              <div className="border-2 border-line-light bg-card-light p-5 shadow-stamp dark:border-line-dark dark:bg-card-dark">
                <div className="flex items-center justify-between border-b-2 border-line-light/15 pb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:border-line-dark dark:text-muted-dark">
                  <span>Stack Cloud</span>
                  <span>Drag to rotate</span>
                </div>
                <div className="mx-auto mt-4 aspect-square w-full max-w-[280px] sm:max-w-[320px]">
                  <IconCloudTheme slugs={iconCloudSlugs} className="h-full w-full" />
                </div>
              </div>
            </BlurFade>

            <BlurFade delay={60}>
              <div className="space-y-8">
                <div>
                  <h3 className="border-b-2 border-line-light pb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-light dark:border-line-dark dark:text-ink-dark">
                    Core Stack
                  </h3>
                  <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {primarySkills.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center gap-2.5 border-b border-line-light/20 pb-2.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-light dark:border-line-dark dark:text-ink-dark"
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
                  <h3 className="border-b-2 border-line-light pb-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink-light dark:border-line-dark dark:text-ink-dark">
                    Supporting Tools
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2.5">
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
        </section>

        <section
          id="projects"
          className="mx-auto max-w-5xl border-t-2 border-line-light px-4 py-14 dark:border-line-dark sm:px-6 md:py-20 lg:px-8"
        >
          <p className="badge">Portfolio</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-5xl uppercase leading-none tracking-[0.02em] sm:text-6xl md:text-7xl">
              Projects
            </h2>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
              Public &amp; private client work
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {projects.map((project, idx) => {
              const inner = (
                <>
                  <div className="project-frame relative aspect-[16/10] overflow-hidden bg-card-light dark:bg-card-dark">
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
                          ? "absolute right-2.5 top-2.5 border-2 border-[#1a1a1a] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#f0ede8]"
                          : "absolute right-2.5 top-2.5 border-2 border-[#1a1a1a] bg-[#e06d2d] px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1a1a1a]"
                      }
                    >
                      {project.is_private ? "Private" : "Live"}
                    </span>
                  </div>
                  <div className="mt-4 space-y-1.5">
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                      {project.company} / {project.type}
                    </p>
                    <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.03em] text-ink-light decoration-accent-light decoration-2 underline-offset-4 group-hover:underline dark:text-ink-dark dark:decoration-accent-dark md:text-3xl">
                      {project.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                      {project.description}
                    </p>
                  </div>
                </>
              );

              return (
                <article key={project.name}>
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
        </section>

        <div
          id="private-project-modal"
          className="invisible pointer-events-none fixed inset-0 z-50 opacity-0 transition-opacity duration-200 [&:target]:visible [&:target]:pointer-events-auto [&:target]:opacity-100"
        >
          <a
            href="#projects"
            aria-label="Close private project modal"
            className="absolute inset-0 block bg-black/70"
          />
          <div className="relative z-10 flex min-h-full items-center justify-center p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="private-modal-title"
              className="card w-full max-w-md border-ink-light dark:border-ink-dark"
            >
              <p className="inline-block border-b-2 border-accent-light pb-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-light dark:border-accent-dark dark:text-accent-dark">
                Private Project
              </p>
              <h3 id="private-modal-title" className="mt-4 font-display text-3xl uppercase tracking-[0.03em]">
                Website URL Unavailable
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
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

        <section
          id="github"
          className="mx-auto max-w-5xl border-t-2 border-line-light px-4 py-14 dark:border-line-dark sm:px-6 md:py-20 lg:px-8"
        >
          <p className="badge">Code</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-5xl uppercase leading-none tracking-[0.02em] sm:text-6xl md:text-7xl">
              GitHub Activity
            </h2>
            <a
              className="link"
              href="https://github.com/RizkyAlfiansyah"
              target="_blank"
              rel="noreferrer"
            >
              @RizkyAlfiansyah
            </a>
          </div>
          <div className="mt-8">
            <BlurFade>
              <GithubActivity username="RizkyAlfiansyah" />
            </BlurFade>
          </div>
        </section>

        <section
          id="contact"
          className="band-inverted border-t-2 border-line-light dark:border-line-dark"
        >
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
            <p className="badge">Inquiries</p>
            <h2 className="mt-3 font-display text-5xl uppercase leading-none tracking-[0.02em] sm:text-6xl md:text-7xl">
              Contact
            </h2>

            <BlurFade>
              <div className="mt-10 grid gap-10 border-t-2 border-[var(--band-line)] pt-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--band-muted)]">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 inline-flex min-h-[44px] items-center break-all font-display text-3xl uppercase tracking-[0.03em] text-[var(--band-ink)] underline decoration-accent-light decoration-4 underline-offset-4 transition-colors hover:bg-accent-light hover:text-[#1a1a1a] sm:text-4xl"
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
                    <a
                      className="hard-btn"
                      href={`mailto:${contact.email}`}
                    >
                      <IconMail className="h-4 w-4" aria-hidden="true" />
                      Email Me
                    </a>
                    <a
                      className="chip-inverted"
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
                          className="chip-inverted"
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
        </section>
      </main>

      <footer className="border-t-2 border-line-light dark:border-line-dark">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-5 font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark sm:px-6 lg:px-8">
          <p>(c) {new Date().getFullYear()} Rizky Alfiansyah. Built with Next.js.</p>
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center px-2 text-ink-light underline decoration-accent-light decoration-2 underline-offset-4 transition-colors hover:bg-accent-light hover:text-[#1a1a1a] dark:text-ink-dark dark:decoration-accent-dark dark:hover:bg-accent-dark dark:hover:text-[#1a1a1a]"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
