"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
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
      <SectionLabel number="01">Stack</SectionLabel>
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

// Grid cell, fractional position in the portrait column, tilt and relative size.
const orbit: Record<number, [number, number, number, number]> = {
  2: [.2, .04, -15, 1],
  9: [.01, .12, 11, .75],
  11: [.15, .24, -10, .9],
  12: [.01, .33, 14, .8],
  17: [.14, .43, -11, .95],
  19: [.01, .54, 9, .7],
  26: [.14, .63, 12, .85],
  27: [.02, .74, -9, .76],
  33: [.17, .83, -12, .93],
  36: [.03, .95, 10, .74],
  42: [.29, .98, 8, .78],
  6: [.79, .04, 12, .94],
  5: [.98, .1, -9, .8],
  15: [.86, .22, 11, .8],
  20: [.99, .31, -14, .71],
  22: [.86, .42, -9, .88],
  23: [.99, .51, 12, .76],
  29: [.845, .62, 9, .78],
  32: [.98, .73, -10, .92],
  39: [.84, .81, 13, .85],
  47: [.96, .94, -13, .76],
  45: [.73, .97, 12, .84]
};

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

// Coordinates in the open bands above and below the text column.
const upper: Record<number, [number, number]> = {
  2: [.09, .62], 9: [.31, .36], 11: [.56, .66], 12: [.82, .39]
};
const lower: Record<number, [number, number]> = {
  17: [.12, .45], 19: [.29, .72], 26: [.5, .36], 27: [.73, .66], 33: [.92, .4]
};
const rightSide: Record<number, number> = {
  5: .04, 20: .21, 22: .36, 23: .51, 32: .67, 39: .83, 47: .99
};

function useSkillLanding() {
  const grid = useRef<HTMLDivElement>(null);
  const tooltip = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = grid.current;
    const hero = document.querySelector<HTMLElement>(".hero");
    const portrait = hero?.querySelector<HTMLElement>(".hero-portrait")?.parentElement;
    const label = tooltip.current;
    if (!root || !hero || !portrait || !label) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const tiles = Array.from(root.querySelectorAll<HTMLElement>(".skill-tile"));
    const hide = () => { label.hidden = true; };
    const hover = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      for (const tile of tiles) {
        if (!tile.hasAttribute("data-floating")) continue;
        const rect = tile.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) continue;
        label.textContent = tile.dataset.name!;
        label.style.left = `${Math.max(85, Math.min(innerWidth - 85, rect.left + rect.width / 2))}px`;
        label.style.top = `${rect.bottom + 6}px`;
        label.hidden = false;
        return;
      }
      hide();
    };
    let frame = 0;
    let render = () => {};
    function schedule() {
      hide();
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        render();
      });
    }

    function measure() {
      if (!root || !hero || !portrait) return;
      hide();
      if (reduced.matches) {
        render = () => {};
        tiles.forEach(tile => {
          tile.removeAttribute("style");
          tile.removeAttribute("data-floating");
        });
        return;
      }

      const mobile = innerWidth < 768;
      const source = portrait.getBoundingClientRect();
      const bounds = hero.getBoundingClientRect();
      const copy = portrait.previousElementSibling!.getBoundingClientRect();
      const bar = document.querySelector("header")!.getBoundingClientRect();
      const room = copy.top - bounds.top - bar.bottom;
      const scatter = !mobile && room > 125;
      const size = Math.min(source.height * (scatter ? .14 : .12), source.width * (scatter ? .155 : .125));
      const top = root.getBoundingClientRect().top + scrollY;
      const start = Math.max(0, top - innerHeight - (mobile ? 150 : 0));
      const section = root.closest("section")!;
      const anchor = section.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(section).scrollMarginTop);
      const distance = Math.max(1, Math.min(anchor - start, innerHeight * .69));
      const paths = tiles.map(tile => {
        const target = tile.parentElement!.getBoundingClientRect();
        const cell = Number(tile.dataset.cell);
        const [x, y, tilt, ratio] = orbit[cell];
        const inset = mobile ? size * .27 : 0;
        let fromX = source.left + inset + (source.width - 2 * inset) * x;
        let fromY = source.top + source.height * y;
        let via: number | undefined;
        if (scatter) {
          const band = upper[cell] ?? lower[cell];
          if (cell === 19 && copy.left > 155) {
            fromX = copy.left * .41;
            fromY = copy.top + copy.height * .58;
          } else if (band) {
            const [u, v] = band;
            fromX = 30 + (copy.right - 30) * u;
            if (upper[cell]) {
              fromY = copy.top - room * (1 - v);
              via = source.left + source.width * (.02 + u * .11);
            } else {
              fromY = copy.bottom + (bounds.bottom - copy.bottom) * v;
            }
          } else if (cell === 15 || cell === 29 || cell === 36) {
            fromX = source.left + source.width * (cell === 29 ? .02 : .14);
            fromY = source.top + source.height * (cell === 15 ? .11 : cell === 29 ? .49 : .79);
          } else if (cell in rightSide) {
            fromY = source.top + source.height * rightSide[cell];
            if (x > .9) fromX += (bounds.right - source.right - 38) * (.45 + y * .4);
          } else if (y < .1 || y > .9) {
            fromY += (y < .1 ? -1 : 1) * (room - 110) * .42;
          }
        } else if (mobile && source.width >= 320 && (cell === 5 || cell === 6)) {
          fromY = source.top - 45;
          fromX = source.right - (cell === 5 ? 10 : 64);
        } else if (mobile && cell === 39 && source.width >= 320) {
          fromX = source.right - 42;
          fromY = source.top + 15;
        } else if (mobile && cell === 47) {
          fromX = source.right - 70;
          fromY = source.bottom - 12;
        } else if (mobile && cell === 45) {
          fromX = source.left + source.width * .61;
          fromY = source.bottom - 9;
        }
        const targetX = target.left + target.width / 2;
        return {
          tile, tilt,
          dx: fromX - targetX,
          dy: fromY - target.top - target.height / 2,
          via: via === undefined ? undefined : via - targetX,
          scale: size * ratio / (target.width - 5),
          delay: via === undefined ? (1 - y) * .21 + (x > .5 ? .04 : 0) : (1 - upper[cell][0]) * .07
        };
      });

      let last = -1;
      render = () => {
        const progress = clamp((scrollY - start) / distance);
        const early = clamp(scrollY / (start + distance));
        if (early === last) return;
        last = early;
        for (const path of paths) {
          const { tile, delay, via } = path;
          const routed = via !== undefined;
          const t = routed ? clamp((early - delay) / .93) : clamp((progress - delay) / .75);
          tile.toggleAttribute("data-floating", t === 0);
          const left = (1 - t) ** 2;
          // Upper stickers pass through the gap between the copy and portrait.
          const down = routed ? clamp((t - .18) / .82) : t;
          const across = routed ? clamp((down - .52) / .48) : clamp((down - .34) / .66);
          const dx = routed ? path.dx + (via - path.dx) * clamp(t / .18) : path.dx;
          const settle = t > .8 ? .06 * Math.sin((t - .8) * Math.PI * 5) : 0;
          tile.style.translate = `${dx * (1 - across) ** 2 * (1 + 2 * across)}px ${path.dy * (1 - down * down) * (1 - down)}px`;
          tile.style.transform = `rotate(${path.tilt * left}deg) scale(${path.scale + (1 - path.scale) * t + settle})`;
        }
      };
      render();
      root.setAttribute("data-ready", "");
    }

    measure();
    document.fonts.ready.then(() => {
      if (root.isConnected) measure();
    });
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(hero);
    observer.observe(portrait);
    hero.addEventListener("pointermove", hover);
    hero.addEventListener("pointerleave", hide);
    reduced.addEventListener("change", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", hover);
      hero.removeEventListener("pointerleave", hide);
    };
  }, []);
  return { grid, tooltip };
}

export function Skills() {
  const [paused, setPaused] = useState(false);
  const { grid, tooltip } = useSkillLanding();

  return (
    <section id="skills" className="band-cream section-bg py-16 md:py-24" data-paused={paused}>
      <span ref={tooltip} hidden aria-hidden="true" className="pointer-events-none fixed z-30 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink-light shadow-md" />
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <SkillsIntro />
          <div className="skill-grid" ref={grid}>
            {cells.map((brand, i) => {
              if (!brand) return <span key={i} aria-hidden="true" />;
              const [cell, name, category] = brand;
              return (
                <SkillButton key={name} label={`${name} · ${category}`} className="skill-cell">
                  <span aria-hidden="true" data-cell={cell} data-name={name} className="skill-tile">
                    <SkillIcon monochrome name={name} className="size-3/5" />
                  </span>
                </SkillButton>
              );
            })}
          </div>
        </div>
        <div className="card marquee mt-8 font-display tracking-wide motion-reduce:flex-col motion-reduce:items-start md:mt-10">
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
