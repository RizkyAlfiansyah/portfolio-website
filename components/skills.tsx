"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  SiAirtable, SiAntdesign, SiBootstrap, SiCoolify, SiCss, SiFirebase, SiGit, SiGooglemaps,
  SiHtml5, SiJavascript, SiKotlin, SiLaravel, SiNextdotjs, SiPhp, SiReact,
  SiRedux, SiSass, SiTailwindcss, SiTypescript, SiVercel, SiWebflow
} from "react-icons/si";
import { DokployIcon } from "@/components/dokploy-icon";
import { ActionIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";

const frontend = "Frontend Development";
const state = "State Management & APIs";
const tools = "Other Technologies & Tools";
const deployment = "DevOps & Deployment";

const brands: [cell: number, name: string, category: string, Icon: IconType, color: string][] = [
  [2, "React.js", frontend, SiReact, "#087ea4"],
  [5, "Next.js", frontend, SiNextdotjs, "#000000"],
  [6, "TypeScript", frontend, SiTypescript, "#3178c6"],
  [9, "Dokploy", deployment, DokployIcon, "#000000"],
  [11, "JavaScript (ES6+)", frontend, SiJavascript, "#f7df1e"],
  [12, "HTML5", frontend, SiHtml5, "#e34f26"],
  [15, "CSS3", frontend, SiCss, "#663399"],
  [17, "Tailwind CSS", frontend, SiTailwindcss, "#06b6d4"],
  [19, "Sass", frontend, SiSass, "#cc6699"],
  [20, "Ant Design", frontend, SiAntdesign, "#1677ff"],
  [22, "Bootstrap", frontend, SiBootstrap, "#7952b3"],
  [23, "Webflow Component Integration", frontend, SiWebflow, "#146ef5"],
  [26, "Redux", state, SiRedux, "#764abc"],
  [27, "Google Maps API", state, SiGooglemaps, "#34a853"],
  [29, "Airtable API", state, SiAirtable, "#18bfff"],
  [32, "Firebase", state, SiFirebase, "#dd2c00"],
  [33, "Git", tools, SiGit, "#f05032"],
  [36, "Kotlin (Mobile)", tools, SiKotlin, "#7f52ff"],
  [39, "Vercel", deployment, SiVercel, "#000000"],
  [42, "PHP", tools, SiPhp, "#777bb4"],
  [45, "Laravel", tools, SiLaravel, "#ff2d20"],
  [47, "Coolify", deployment, SiCoolify, "#6b16ed"]
];

const concepts = [
  "LLM API Integration", "Prompt Engineering", "Structured Response Parsing",
  "AI-Assisted Workflow Automation", "Zustand", "RESTful API Integration",
  "Responsive Web Design", "UI/UX Design Validation"
];

const cells = Array.from({ length: 48 }, (_, i) => brands.find(([cell]) => cell === i + 1));

function SkillsIntro() {
  const intro = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = intro.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.classList.add("is-armed");
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.replace("is-armed", "is-in");
      observer.disconnect();
    }, { rootMargin: "0px 0px -48px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={intro} className="skills-intro">
      <SectionLabel number="06">Stack</SectionLabel>
      <h2 className="ttl" aria-label="Skills">
        {Array.from("Skills", (letter, i) => (
          <span key={i} aria-hidden="true" className="inline-block" style={{ animationDelay: `${i * 75}ms` }}>
            {letter}
          </span>
        ))}
      </h2>
      <p className="mt-4 text-[var(--band-muted)] md:text-sm lg:text-xl">Frontend, AI &amp; deployment</p>
    </div>
  );
}

function SkillButton({ label, children, className, onClick }: {
  label: string;
  children: ReactNode;
  className: string;
  onClick?: () => void;
}) {
  const [center, setCenter] = useState<number | null>(null);

  useEffect(() => {
    if (center === null) return;
    const hide = () => setCenter(null);
    const dismiss = (event: KeyboardEvent) => { if (event.key === "Escape") hide(); };
    window.addEventListener("resize", hide);
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("resize", hide);
      window.removeEventListener("keydown", dismiss);
    };
  }, [center]);

  function show(button: HTMLButtonElement) {
    const { left, width } = button.getBoundingClientRect();
    setCenter(left + width / 2);
  }

  return (
    <button
      type="button"
      className={`relative ${className}`}
      aria-label={label}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") show(event.currentTarget); }}
      onPointerLeave={(event) => { if (event.pointerType !== "touch") setCenter(null); }}
      onFocus={(event) => show(event.currentTarget)}
      onBlur={() => setCenter(null)}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        show(event.currentTarget);
        onClick?.();
      }}
    >
      {children}
      {center !== null && (
        <span
          role="tooltip"
          className="skill-tooltip"
          style={{ transform: `translateX(clamp(calc(1rem - ${center}px), -50%, calc(100vw - ${center}px - 100% - 1rem)))` }}
        >
          {label}
        </span>
      )}
    </button>
  );
}

export function Skills() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="skills" className="band-cream py-16 md:py-24" data-paused={paused}>
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <SkillsIntro />
          <div className="skill-grid">
            {cells.map((brand, i) => {
              if (!brand) return <span key={i} aria-hidden="true" />;
              const [cell, name, category, Icon, color] = brand;
              return (
                <SkillButton key={name} label={`${name} · ${category}`} className="skill-cell">
                  <span className="skill-tile" style={{ color, animationDelay: `-${cell * 2.7}s` }}>
                    <Icon aria-hidden="true" className={`size-3/5 ${Icon === SiJavascript ? "bg-black" : ""}`} />
                  </span>
                </SkillButton>
              );
            })}
          </div>
        </div>
        <ul className="my-8 flex flex-wrap gap-2 md:my-10">
          {concepts.map((name) => (
            <li key={name} className="border border-[var(--band-line-soft)] bg-[var(--band-surface)] px-2.5 py-1 font-mono text-xs">
              {name}
            </li>
          ))}
        </ul>
        <div className="marquee">
          <span className="max-w-[45%] shrink-0 font-display text-2xl tracking-wide md:text-3xl">Works with</span>
          <div className="min-w-0 overflow-clip" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center">
                  {brands.map(([, name, , Icon]) => (
                    <Icon key={name} className="mx-4 size-6 md:mx-5 md:size-7" />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <SkillButton
            label={paused ? "Play skills animations" : "Pause skills animations"}
            className="icon-button motion-reduce:hidden"
            onClick={() => setPaused(!paused)}
          >
            <ActionIcon name={paused ? "play" : "pause"} />
          </SkillButton>
        </div>
      </div>
    </section>
  );
}
