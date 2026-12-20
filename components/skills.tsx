"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TbApi, TbBraces, TbDeviceMobile, TbLayersIntersect, TbMessage, TbPencilCheck, TbPrompt, TbAutomation } from "react-icons/tb";
import { SkillIcon } from "@/components/skill-icon";
import { ActionIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";

const frontend = "Frontend Development";
const state = "State Management & APIs";
const tools = "Other Technologies & Tools";
const deployment = "DevOps & Deployment";

const brands: [cell: number, name: string, category: string][] = [
  [2, "React.js", frontend],
  [5, "Next.js", frontend],
  [6, "TypeScript", frontend],
  [9, "Dokploy", deployment],
  [11, "JavaScript (ES6+)", frontend],
  [12, "HTML5", frontend],
  [15, "CSS3", frontend],
  [17, "Tailwind CSS", frontend],
  [19, "Sass", frontend],
  [20, "Ant Design", frontend],
  [22, "Bootstrap", frontend],
  [23, "Webflow Component Integration", frontend],
  [26, "Redux", state],
  [27, "Google Maps API", state],
  [29, "Airtable API", state],
  [32, "Firebase", state],
  [33, "Git", tools],
  [36, "Kotlin (Mobile)", tools],
  [39, "Vercel", deployment],
  [42, "PHP", tools],
  [45, "Laravel", tools],
  [47, "Coolify", deployment]
];

const concepts = [
  ["LLM API Integration", TbMessage],
  ["Prompt Engineering", TbPrompt],
  ["Structured Response Parsing", TbBraces],
  ["AI-Assisted Workflow Automation", TbAutomation],
  ["Zustand", TbLayersIntersect],
  ["RESTful API Integration", TbApi],
  ["Responsive Web Design", TbDeviceMobile],
  ["UI/UX Design Validation", TbPencilCheck]
] as const;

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
              const [cell, name, category] = brand;
              return (
                <SkillButton key={name} label={`${name} · ${category}`} className="skill-cell">
                  <span className="skill-tile" style={{ animationDelay: `-${cell * 2.7}s` }}>
                    <SkillIcon monochrome name={name} className="size-3/5" />
                  </span>
                </SkillButton>
              );
            })}
          </div>
        </div>
        <div className="marquee mt-8 font-display tracking-wide motion-reduce:flex-col motion-reduce:items-start md:mt-10">
          <span className="shrink-0 text-2xl md:text-3xl">Plus</span>
          <div className="min-w-0 motion-safe:overflow-clip">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <ul key={copy} role="list" aria-hidden={copy === 1} className="flex flex-wrap gap-y-2 text-xl motion-reduce:last:hidden md:text-2xl">
                  {concepts.map(([name, Icon]) => (
                    <li key={name} className="flex items-center gap-3 pr-3 md:gap-5 md:pr-5">
                      <span className="skill-tile"><Icon aria-hidden="true" className="size-3/5" /></span>
                      {name}
                    </li>
                  ))}
                </ul>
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
