"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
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

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

// Each slot is independent of the skill currently visiting it.
function heroSlots(source: DOMRect, copy: DOMRect, bounds: DOMRect, mobile: boolean) {
  const room = copy.top - bounds.top - document.querySelector("header")!.getBoundingClientRect().bottom;
  const spread = !mobile && room > 125;
  const size = Math.min(source.height * .15, source.width * .155);
  const slot = (x: number, y: number, tilt: number, ratio: number, via?: number) =>
    ({ x, y, tilt, size: size * ratio, via });
  const near = (x: number, y: number, tilt: number, ratio: number) =>
    slot(source.left + source.width * x, source.top + source.height * y, tilt, ratio);
  const slots = [
    spread ? slot(copy.left + copy.width * .24, copy.top - room * .46, -13, .95, source.left + source.width * .05)
      : near(.14, .13, -13, .95),
    near(.89, .27, 12, .84),
    spread ? slot(copy.left + copy.width * .62, copy.bottom + (bounds.bottom - copy.bottom) * .54, 11, .89)
      : near(.14, .81, 11, .89),
    near(.87, .78, -12, 1),
    near(.09, .48, -9, .8)
  ];
  if (!mobile) {
    slots.push(near(.76, .035, 9, .78), near(.28, .94, -10, .86));
  }
  return slots;
}

function useSkillLanding() {
  const [order, setOrder] = useState(cells);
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
    // Deal the real grid faces into stacks, preserving the order on resize.
    let stacks: number[][] = [];
    let nextSlot = 0;
    let visible = false;
    let timer = 0;
    let pop: Animation | undefined;
    let gridVisible = false;
    let landed = false;
    let interacting = false;
    let targets: DOMRect[] = [];
    let boxes: DOMRect[] = [];
    let slide: Animation | undefined;
    const recent: HTMLElement[] = [];

    function slideIntoBlank() {
      if (!root) return;
      const children = Array.from(root.children);
      const blanks = boxes.map((_, i) => i).filter(i => children[i].tagName === "SPAN");
      const options = tiles.flatMap((tile, index) => {
        if (recent.includes(tile)) return [];
        const from = targets[index];
        return blanks.flatMap(to => {
          const x = from.left - boxes[to].left;
          const y = from.top - boxes[to].top;
          if (Math.max(Math.abs(x), Math.abs(y)) > from.width * 1.5) return [];
          return [{ tile, index, to, x, y }];
        });
      });
      if (!options.length) return;
      const { tile, index, to, x, y } = options[Math.floor(Math.random() * options.length)];
      const from = children.indexOf(tile.parentElement!);
      recent.unshift(tile);
      recent.length = Math.min(recent.length, 3);

      // Move the keyed button in reading order. Only its face travels, leaving
      // the empty cell outlines fixed and the next flight aimed at the new box.
      flushSync(() => setOrder(previous => {
        const next = previous.slice();
        next[to] = next[from];
        next[from] = undefined;
        return next;
      }));
      targets[index] = boxes[to];
      slide = tile.animate([
        { transform: `translate(${x}px, ${y}px)` },
        { transform: `translate(${x / 2}px, ${y / 2 - 8}px) rotate(5deg) scale(1.08)`, offset: .48 },
        { transform: "translateY(2px) scale(.97)", offset: .86 },
        { transform: "none" }
      ], { duration: 620, easing: "ease-in-out" });
    }

    function mode() {
      if (document.hidden || reduced.matches || root?.closest('[data-paused="true"]')) return;
      if (visible && scrollY <= 0 && stacks.length) return "hero";
      if (gridVisible && landed && !interacting && !root?.matches(":focus-within") && tiles.length > 1) return "grid";
    }

    let scheduled: ReturnType<typeof mode>;
    function syncCycle() {
      const current = mode();
      if (current === scheduled) return;
      scheduled = current;
      clearTimeout(timer);
      if (current !== "hero") pop?.cancel();
      if (current !== "grid") slide?.cancel();
      if (!current) return;
      timer = window.setTimeout(() => {
        scheduled = undefined;
        if (mode() === current) {
          if (current === "hero") cycleStack();
          else slideIntoBlank();
        }
        syncCycle();
      }, current === "hero" ? 3200 / stacks.length : 3200);
    }

    function cycleStack() {
      const stack = stacks[nextSlot];
      nextSlot = (nextSlot + 1) % stacks.length;
      const outgoing = tiles[stack[0]];
      stack.push(stack.shift()!);
      const incoming = tiles[stack[0]];
      if (label && !label.hidden && label.textContent === outgoing.dataset.name) {
        label.textContent = incoming.dataset.name!;
      }
      render(true);
      pop = incoming.animate([
        { scale: ".55", rotate: "-14deg", opacity: .3 },
        { scale: "1.12", rotate: "4deg", opacity: 1, offset: .68 },
        { scale: "1" }
      ], { duration: 310, easing: "ease-out" });
    }

    let frame = 0;
    let render: (force?: boolean) => void = () => {};
    let dirty = false;
    function resize() {
      dirty = true;
      schedule();
    }
    function schedule() {
      hide();
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        if (dirty) {
          dirty = false;
          measure();
        } else {
          render();
          syncCycle();
        }
      });
    }

    function measure() {
      if (!root || !hero || !portrait) return;
      hide();
      if (reduced.matches) {
        syncCycle();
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
      const slots = heroSlots(source, copy, bounds, mobile);
      const count = Math.min(slots.length, tiles.length);
      if (stacks.length !== count) {
        stacks = Array.from({ length: count }, () => []);
        tiles.forEach((_, index) => stacks[index % count].push(index));
        nextSlot = 0;
      }
      const top = root.getBoundingClientRect().top + scrollY;
      const start = Math.max(0, top - innerHeight - (mobile ? 150 : 0));
      const section = root.closest("section")!;
      const anchor = section.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(section).scrollMarginTop);
      const distance = Math.max(1, Math.min(anchor - start, innerHeight * .69));
      const children = Array.from(root.children);
      boxes = children.map(child => child.getBoundingClientRect());
      targets = tiles.map(tile => boxes[children.indexOf(tile.parentElement!)]);
      let last = -1;
      render = (force = false) => {
        const progress = clamp((scrollY - start) / distance);
        const early = clamp(scrollY / (start + distance));
        if (!force && early === last) return;
        last = early;
        landed = early === 1;
        stacks.forEach((stack, position) => {
          const { x, y, tilt, size, via } = slots[position];
          const delay = (1 - clamp((y - source.top) / source.height)) * .08;
          stack.forEach((index, depth) => {
            const tile = tiles[index];
            const target = targets[index];
            const t = via === undefined
              ? clamp((progress - delay - depth * .09) / (mobile ? .56 : .65))
              : clamp((early - depth * .055) / .83);
            const floating = depth === 0 && t === 0;
            tile.toggleAttribute("data-floating", floating);
            tile.style.willChange = floating || (t > 0 && t < 1) ? "transform" : "";
            tile.style.opacity = depth === 0 ? "1" : String(clamp(t * 18));
            tile.style.zIndex = t < 1 ? String(stack.length + 1 - depth) : "";
            // Route the upper sticker around the copy before descending.
            const down = via === undefined ? t : clamp((t - .18) / .82);
            const across = clamp((down - .52) / .48);
            const fromX = via === undefined ? x : x + (via - x) * clamp(t / .18);
            const dx = fromX - target.left - target.width / 2;
            const dy = y - target.top - target.height / 2;
            const scale = size / (target.width - 5);
            const settle = t > .8 ? .06 * Math.sin((t - .8) * Math.PI * 5) : 0;
            tile.style.translate = `${dx * (1 - across) ** 2 * (1 + 2 * across)}px ${dy * (1 - down * down) * (1 - down)}px`;
            tile.style.transform = `rotate(${tilt * (1 - t) ** 2}deg) scale(${scale + (1 - scale) * t + settle})`;
          });
        });
      };
      render();
      syncCycle();
      root.setAttribute("data-ready", "");
    }

    const visibility = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) visible = entry.isIntersecting;
        else gridVisible = entry.isIntersecting;
      }
      syncCycle();
    });
    visibility.observe(hero);
    visibility.observe(root);
    const enter = (event: PointerEvent) => {
      interacting = event.pointerType !== "touch";
      syncCycle();
    };
    const leave = () => { interacting = false; syncCycle(); };
    root.addEventListener("pointerenter", enter);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("focusin", syncCycle);
    root.addEventListener("focusout", syncCycle);
    const pause = new MutationObserver(syncCycle);
    pause.observe(root.closest("section")!, { attributes: true, attributeFilter: ["data-paused"] });
    document.addEventListener("visibilitychange", syncCycle);
    measure();
    document.fonts.ready.then(() => {
      if (root.isConnected) measure();
    });
    window.visualViewport?.addEventListener("resize", resize);
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    observer.observe(hero);
    observer.observe(portrait);
    hero.addEventListener("pointermove", hover);
    hero.addEventListener("pointerleave", hide);
    reduced.addEventListener("change", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.visualViewport?.removeEventListener("resize", resize);
      visibility.disconnect();
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("focusin", syncCycle);
      root.removeEventListener("focusout", syncCycle);
      slide?.cancel();
      pause.disconnect();
      document.removeEventListener("visibilitychange", syncCycle);
      clearTimeout(timer);
      pop?.cancel();
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", hover);
      hero.removeEventListener("pointerleave", hide);
    };
  }, []);
  return { grid, tooltip, order };
}

export function Skills() {
  const [paused, setPaused] = useState(false);
  const { grid, tooltip, order } = useSkillLanding();

  return (
    <section tabIndex={-1} id="skills" className="band-cream section-bg py-16 md:py-24" data-paused={paused}>
      <span ref={tooltip} hidden aria-hidden="true" className="pointer-events-none fixed z-30 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink-light shadow-md" />
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <SkillsIntro />
          <div className="skill-grid" ref={grid}>
            {order.map((brand, i) => {
              if (!brand) return <span key={i} aria-hidden="true" />;
              const [cell, name, category] = brand;
              return (
                <SkillButton key={name} label={`${name} · ${category}`} className="skill-cell">
                  <span aria-hidden="true" data-tone={cell % 5} data-name={name} className="skill-tile">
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
