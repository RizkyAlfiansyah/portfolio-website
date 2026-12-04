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
      "Implemented UI/UX designs into fully functional web applications, reviewing and validating designs prior to development.",
      "Collaborated with backend engineers to integrate RESTful APIs and align technical implementation with project documentation.",
      "Initiated and structured scalable frontend codebases using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Implemented AI integrations by consuming LLM-based APIs, handling prompt engineering, response parsing, and workflow automation to enhance product functionality."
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
      "Implemented ERP design into a working app and reviewed it before implementation.",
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
      "Implemented designs into working apps and reviewed them before implementation.",
      "Collaborated with backend to integrate APIs based on project documents.",
      "Initiated codebase using React.js, Sass, and Next.js for future use.",
      "Maintained the finished product and prioritized work efficiently.",
      "Worked independently and within a team to solve problems."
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
    description: "Showcase site highlighting selected work and contact details.",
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
    description: "Landing page for a hair serum with responsive UI and shopping product.",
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

  return (
    <main className="relative min-h-screen overflow-x-hidden px-4 pb-24 pt-16 sm:px-6 md:pt-10 lg:px-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 md:gap-16">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-line-light pb-6 dark:border-line-dark">
          <div className="min-w-0 max-w-full">
            <h1 className="font-display text-[2.75rem] uppercase leading-[0.95] tracking-[0.02em] sm:text-6xl md:text-8xl">
              <MorphingText
                texts={nameMorphs}
                className="whitespace-nowrap"
                intervalMs={4200}
                morphMs={5000}
                pauseMs={1000}
              />
            </h1>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:text-muted-dark">
              Denpasar, Bali - Available for remote collaborations
            </p>
          </div>
          <div className="fixed right-4 top-3 z-30 md:static md:ml-0">
            <AnimatedThemeToggle />
          </div>
        </header>

        <section className="grid gap-8 max-md:flex flex-col-reverse md:grid-cols-[1.15fr_0.85fr] md:gap-10 overflow-visible">
          <BlurFade>
            <div className="space-y-6">
              <h2 className="border-l-4 border-accent-light pl-4 font-display text-4xl uppercase leading-[0.96] tracking-[0.02em] dark:border-accent-dark md:text-6xl">
                Thoughtfully crafted interfaces, built to perform.
              </h2>
              <p className="max-w-[90vw] overflow-hidden font-mono text-[11px] uppercase tracking-[0.12em] text-ink-light dark:text-accent-dark sm:max-w-full sm:text-sm sm:tracking-[0.28em]">
                <TypingAnimation
                  texts={typingTexts}
                  className="whitespace-nowrap"
                  durationMs={2600}
                  pauseMs={1800}
                />
              </p>
              <p className="text-base leading-relaxed text-muted-light dark:text-muted-dark">
                A dedicated web developer specializing in interactive and responsive web applications using modern frontend technologies. Skilled in HTML, CSS, JavaScript, and React, I create user-friendly, visually appealing interfaces. Focused on efficiency and design, I deliver innovative solutions aligned with client needs and industry trends.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  className="hard-btn"
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Download CV
                </a>
              </div>
            </div>
          </BlurFade>

          <Lanyard className="w-full h-[460px] md:h-[500px] md:-mt-40 mt-0" />
        </section>

        <div className="marquee py-3" aria-label="Skills overview">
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

        <section className="section-grid" id="experience">
          <div>
            <p className="badge">Experience</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Work Experience
            </h3>
          </div>
          <div className="space-y-6">
            {experiences.map((experience, index) => (
              <BlurFade key={experience.company} delay={index * 60}>
                <div className="card space-y-4">
                  <div className="border-b-2 border-line-light/15 pb-3 dark:border-line-dark">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-light dark:text-accent-dark">
                      {experience.period || "Date not specified"}
                    </p>
                    <h4 className="mt-2 font-display text-2xl uppercase tracking-[0.03em] md:text-3xl">
                      {experience.role}
                    </h4>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                      {experience.company}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                    {experience.highlights.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <section className="section-grid" id="teaching">
          <div>
            <p className="badge">Teaching</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Instructor Role
            </h3>
          </div>
          <BlurFade>
            <div className="card space-y-4">
              <div className="border-b-2 border-line-light/15 pb-3 dark:border-line-dark">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-light dark:text-accent-dark">
                  {teaching.period}
                </p>
                <h4 className="mt-2 font-display text-2xl uppercase tracking-[0.03em] md:text-3xl">
                  {teaching.role}
                </h4>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                  {teaching.company}
                </p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                {teaching.highlights.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </section>

        <section className="section-grid" id="internship">
          <div>
            <p className="badge">Internship</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Professional Internship
            </h3>
          </div>
          <BlurFade>
            <div className="card space-y-4">
              <div className="border-b-2 border-line-light/15 pb-3 dark:border-line-dark">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-light dark:text-accent-dark">
                  {internship.period}
                </p>
                <h4 className="mt-2 font-display text-2xl uppercase tracking-[0.03em] md:text-3xl">
                  {internship.role}
                </h4>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                  {internship.company}
                </p>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                {internship.highlights.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </BlurFade>
        </section>

        <section className="section-grid" id="education">
          <div>
            <p className="badge">Education</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Academic Background
            </h3>
          </div>
          <div className="space-y-4">
            {education.map((item) => (
              <BlurFade key={item.school}>
                <div className="card">
                  <h4 className="font-display text-2xl uppercase tracking-[0.03em] md:text-3xl">
                    {item.degree}
                  </h4>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted-light dark:text-muted-dark">
                    {item.school}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </section>

        <section className="section-grid" id="skills">
          <div>
            <p className="badge">Skills</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Core Stack
            </h3>
          </div>
          <div className="space-y-6">
            <BlurFade>
              <div className="card space-y-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-light dark:text-muted-dark">
                  Core Stack
                </p>
                <div className="flex items-center justify-center border-2 border-line-light bg-base-light p-6 dark:border-line-dark dark:bg-base-dark">
                  <div className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] aspect-square">
                    <IconCloudTheme slugs={iconCloudSlugs} className="h-full w-full" />
                  </div>
                </div>
              </div>
            </BlurFade>
            <BlurFade delay={60}>
              <div className="card space-y-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-light dark:text-muted-dark">
                  Supporting
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {secondarySkills.map((item) => (
                    <span key={item.name} className="chip">
                      <SkillIcon
                        name={item.name}
                        slug={item.slug}
                        size={16}
                        className="h-4 w-4"
                        fallbackLabel={item.fallbackLabel}
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </BlurFade>
          </div>
        </section>

        <section className="section-grid" id="projects">
          <div>
            <p className="badge">Projects</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Selected Work
            </h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, idx) => {
              const cardContent = (
                <>
                  <div className="overflow-hidden border-2 border-line-light bg-base-light dark:border-line-dark dark:bg-base-dark">
                    <Image
                      src={project.image}
                      alt={project.name}
                      width={900}
                      height={600}
                      className="h-44 w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-between gap-3">
                    <span className="chip text-[11px]">{project.company}</span>
                    <div>
                      <h4 className="font-display text-2xl uppercase tracking-[0.03em]">
                        {project.name}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-muted-light dark:text-muted-dark">
                        {project.description}
                      </p>
                    </div>
                  </div>
                </>
              );

              return (
                <BlurFade key={project.name} delay={idx * 60}>
                  {project.is_private ? (
                    <a
                      href="#private-project-modal"
                      className="card card-interactive block h-full space-y-4"
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="card card-interactive block h-full space-y-4"
                    >
                      {cardContent}
                    </a>
                  )}
                </BlurFade>
              );
            })}
          </div>
        </section>

        <div
          id="private-project-modal"
          className="pointer-events-none fixed inset-0 z-50 opacity-0 transition-opacity duration-200 [&:target]:pointer-events-auto [&:target]:opacity-100"
        >
          <a
            href="#projects"
            aria-label="Close private project modal"
            className="absolute inset-0 block bg-black/70"
          />
          <div className="relative z-10 flex min-h-full items-center justify-center p-4">
            <div className="card w-full max-w-md border-ink-light dark:border-ink-dark">
              <p className="inline-block border-b-2 border-accent-light pb-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-light dark:border-accent-dark dark:text-accent-dark">
                Private Project
              </p>
              <h4 className="mt-4 font-display text-3xl uppercase tracking-[0.03em]">
                Website URL Unavailable
              </h4>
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

        <section className="section-grid" id="github">
          <div>
            <p className="badge">GitHub</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Recent Activity
            </h3>
          </div>
          <BlurFade>
            <div className="card">
              <GithubActivity username="RizkyAlfiansyah" />
            </div>
          </BlurFade>
        </section>

        <section className="section-grid" id="contact">
          <div>
            <p className="badge">Contact</p>
            <h3 className="mt-4 font-display text-3xl uppercase leading-none tracking-[0.03em] md:text-4xl">
              Let&apos;s Connect
            </h3>
          </div>
          <BlurFade>
            <div className="card space-y-5 border-t-4 border-t-accent-light dark:border-t-accent-dark">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-light dark:text-muted-dark">
                Contact
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <IconMapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <p className="font-medium">{contact.address}</p>
                </div>
                <div className="flex items-center gap-3 text-muted-light dark:text-muted-dark">
                  <IconPhone className="h-4 w-4 shrink-0" />
                  <p>{contact.phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <IconMail className="h-4 w-4 shrink-0" />
                  <a className="link" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </div>
              </div>
              <div className="space-y-3 border-t-2 border-line-light/15 pt-4 dark:border-line-dark">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink-light dark:text-muted-dark">
                  Social
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      className="chip"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {(() => {
                        const Icon = social.icon;
                        return <Icon className="h-4 w-4" />;
                      })()}
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </BlurFade>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-line-light pt-8 font-mono text-xs uppercase tracking-[0.14em] text-muted-light dark:border-line-dark dark:text-muted-dark">
          <p>(c) {new Date().getFullYear()} Rizky Alfiansyah. Crafted with Next.js.</p>
        </footer>
      </div>
    </main>
  );
}
