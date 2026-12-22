"use client";

import { useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { LocaleContext, useMessages } from "./locale";
import { trackUmamiOnce } from "@/lib/umami";
import { flushSync } from "react-dom";
import { TbApi, TbBraces, TbDeviceMobile, TbLayersIntersect, TbMessage, TbPencilCheck, TbPrompt, TbAutomation } from "react-icons/tb";
import { onScrollFrame } from "@/components/scroll-frame";
import { enableSkillDrag } from "@/components/skill-drag";
import { SkillIcon } from "@/components/skill-icon";
import { ActionIcon } from "@/components/icons";
import { SectionLabel } from "@/components/section-label";

const brands: [cell: number, name: string, category: "frontend" | "state" | "tools" | "deployment"][] = [
  [2, "React.js", "frontend"],
  [5, "Next.js", "frontend"],
  [6, "TypeScript", "frontend"],
  [9, "Dokploy", "deployment"],
  [11, "JavaScript (ES6+)", "frontend"],
  [12, "HTML5", "frontend"],
  [15, "CSS3", "frontend"],
  [17, "Tailwind CSS", "frontend"],
  [19, "Sass", "frontend"],
  [20, "Ant Design", "frontend"],
  [22, "Bootstrap", "frontend"],
  [23, "Webflow", "frontend"],
  [26, "Redux", "state"],
  [27, "Google Maps API", "state"],
  [29, "Airtable API", "state"],
  [32, "Firebase", "state"],
  [33, "Git", "tools"],
  [36, "Kotlin", "tools"],
  [39, "Vercel", "deployment"],
  [42, "PHP", "tools"],
  [45, "Laravel", "tools"],
  [47, "Coolify", "deployment"]
];

const concepts = [
  ["llm", TbMessage],
  ["prompt", TbPrompt],
  ["parsing", TbBraces],
  ["automation", TbAutomation],
  ["zustand", TbLayersIntersect],
  ["rest", TbApi],
  ["responsive", TbDeviceMobile],
  ["validation", TbPencilCheck]
] as const;

const cells = Array.from({ length: 48 }, (_, i) => brands.find(([cell]) => cell === i + 1));

function SkillsIntro() {
  const t = useMessages();
  return (
    <div className="skills-intro">
      <SectionLabel number="01">{t.stackLabel}</SectionLabel>
      <h2 className="ttl">{t.nav.skills}</h2>
      <p className="mt-4 text-[var(--band-muted)] md:text-sm lg:text-xl">{t.subtitle}</p>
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
      aria-describedby={className === "skill-cell" ? "skill-instructions" : undefined}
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

// Leave room for the pop animation, rotation and hover drift, plus the text outline and jitter.
function clearHeroCopy(spot: ReturnType<typeof heroSpot>, zones: DOMRect[], mobile: boolean) {
  const clearance = spot.size * .72 + 6 + 24;
  for (const box of zones) {
    if (spot.x <= box.left - clearance || spot.x >= box.right + clearance ||
        spot.y <= box.top - clearance || spot.y >= box.bottom + clearance) continue;
    if (mobile) spot.y = box.bottom + clearance;
    else spot.x = box.right + clearance;
  }
  return spot;
}

function heroSpot(source: DOMRect, copy: DOMRect, bounds: DOMRect, room: number,
  mobile: boolean, position: number, [u, v, angle, scale]: number[]) {
  const size = Math.min(mobile ? 44 : 70, source.width * .135) * (.8 + scale * .2);
  const tilt = (angle < .5 ? -1 : 1) * (7 + angle * 9);
  const right = position % 2 === 1;
  const row = Math.floor(position / 2);
  const leftEdge = mobile ? bounds.left + size : copy.right + size;
  const center = source.left + source.width / 2;
  const half = Math.min(source.width * .39, source.height * .29);
  const left = leftEdge + u * Math.max(0, center - half - size - leftEdge);
  const edge = bounds.right - size;
  const x = right ? edge - u * Math.max(0, edge - center - half - size) : left;
  const top = Math.max(source.top + size, copy.top - room + size);
  const bottom = Math.min(source.bottom - size, bounds.bottom - size - 84);
  const y = top + (bottom - top) * (row + v * (mobile ? .4 : .24)) / (mobile ? 1.4 : 2.24);
  if (!mobile && !right && room > size * 2 + 30) {
    const inCopy = copy.left + copy.width * (.09 + u * .82);
    if (row === 0) return { x: inCopy, y: copy.top - size - 12 - v * (room - 2 * size - 24), tilt, size, via: left };
    if (row === 2) return { x: inCopy, y: copy.bottom + size + v * (bounds.bottom - copy.bottom - 2 * size), tilt, size };
  }
  return { x, y, tilt, size };
}

function useSkillLanding() {
  const t = useMessages();
  const locale = useContext(LocaleContext);
  const [order, setOrder] = useState(cells);
  const status = useRef<HTMLSpanElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const tooltip = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = grid.current;
    const hero = document.querySelector<HTMLElement>(".hero");
    const portrait = hero?.querySelector<HTMLElement>(".hero-portrait")?.parentElement;
    const label = tooltip.current;
    if (!root || !hero || !portrait || !label) return;

    const copyColumn = portrait.previousElementSibling!;
    const protectedElements = [...Array.from(copyColumn.children), copyColumn.querySelector(".surname")!];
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
    const queue = tiles.map((_, i) => i);
    const randomize = () => tiles.map(() => Array.from({ length: 4 }, () => Math.random()));
    let rolls = randomize();
    let batch = 0;
    let pops: Animation[] = [];
    let visible = false;
    let timer = 0;
    let gridVisible = false;
    let landed = false;
    let interacting = false;
    let targets: DOMRect[] = [];
    let boxes: DOMRect[] = [];
    let slide: Animation | undefined;
    const recent: HTMLElement[] = [];
    const placed = new Set<HTMLElement>();
    let dragging = false;
    let settles: Animation[] = [];

    function move(from: number, to: number, dx = 0, dy = 0, manual = false) {
      if (!root) return;
      const moving = root.children[from].querySelector<HTMLElement>(".skill-tile")!;
      const other = root.children[to].querySelector<HTMLElement>(".skill-tile");
      if (from !== to) {
        // Keep DOM reading order and cached flight destinations in sync.
        flushSync(() => setOrder(previous => {
          const next = previous.slice();
          [next[from], next[to]] = [next[to], next[from]];
          return next;
        }));
        targets[tiles.indexOf(moving)] = boxes[to];
        if (other) targets[tiles.indexOf(other)] = boxes[from];
        if (manual) {
          placed.add(moving);
          if (other) placed.add(other);
        }
      }
      if (reduced.matches) return;
      const x = boxes[from].left - boxes[to].left;
      const y = boxes[from].top - boxes[to].top;
      const settle = (tile: HTMLElement, x: number, y: number) => tile.animate([
        { transform: `translate(${x}px, ${y}px)` },
        { transform: `translate(${x / 2}px, ${y / 2 - 8}px) rotate(5deg) scale(1.08)`, offset: .48 },
        { transform: "translateY(2px) scale(.97)", offset: .86 },
        { transform: "none" }
      ], { duration: manual ? 290 : 620, easing: "ease-in-out" });
      if (!manual) slide = settle(moving, x, y);
      else {
        settles = [settle(moving, x + dx, y + dy)];
        if (other && moving !== other) settles.push(settle(other, -x, -y));
      }
    }

    function availableMoves() {
      if (!root) return [];
      const children = Array.from(root.children);
      const blanks = boxes.map((_, i) => i).filter(i => children[i].tagName === "SPAN");
      return tiles.flatMap((tile, index) => {
        if (placed.has(tile) || recent.includes(tile)) return [];
        const from = targets[index];
        return blanks.flatMap(to => {
          const x = from.left - boxes[to].left;
          const y = from.top - boxes[to].top;
          if (Math.max(Math.abs(x), Math.abs(y)) > from.width * 1.5) return [];
          return [{ tile, to }];
        });
      });
    }

    function slideIntoBlank(options: ReturnType<typeof availableMoves>) {
      if (!root) return;
      const { tile, to } = options[Math.floor(Math.random() * options.length)];
      const from = Array.from(root.children).indexOf(tile.parentElement!);
      recent.unshift(tile);
      recent.length = Math.min(recent.length, 3);

      move(from, to);
    }

    function mode() {
      if (dragging || document.hidden || reduced.matches || root?.closest('[data-paused="true"]')) return;
      if (visible && scrollY <= 0 && batch) return "hero";
      if (gridVisible && landed && !interacting && !root?.matches(":focus-within") && tiles.length > 1) return "grid";
    }

    let scheduled: ReturnType<typeof mode>;
    function syncCycle() {
      const current = mode();
      if (current === scheduled) return;
      scheduled = current;
      clearTimeout(timer);
      if (current !== "hero") pops.forEach(animation => animation.cancel());
      if (current !== "grid") slide?.cancel();
      if (!current) return;
      const options = current === "grid" ? availableMoves() : [];
      if (current === "grid" && !options.length) return;
      timer = window.setTimeout(() => {
        scheduled = undefined;
        if (mode() === current) {
          if (current === "hero") nextBatch();
          else slideIntoBlank(options);
        }
        syncCycle();
      }, 3200);
    }

    function nextBatch() {
      hide();
      const outgoing = queue.slice(0, batch);
      pops = outgoing.map((index, i) => tiles[index].animate([
        { scale: "1", opacity: 1 }, { scale: ".45", rotate: "-15deg", opacity: 0 }
      ], { delay: i * 32, duration: 160, fill: "forwards", easing: "ease-in" }));
      pops[pops.length - 1].onfinish = () => {
        if (mode() !== "hero") return;
        pops.forEach(animation => animation.cancel());
        // Requeue the previous group in a fresh order after all unseen skills.
        const used = queue.splice(0, batch);
        while (used.length) queue.push(used.splice(Math.floor(Math.random() * used.length), 1)[0]);
        rolls = randomize();
        render(true);
        pops = queue.slice(0, batch).map((index, i) => tiles[index].animate([
          { scale: ".5", rotate: "-14deg", opacity: 0 },
          { scale: "1.08", rotate: "4deg", opacity: 1, offset: .7 },
          { scale: "1" }
        ], { delay: i * 34, duration: 290, fill: "backwards", easing: "ease-out" }));
      };
    }

    let render: (force?: boolean) => void = () => {};
    const scroll = onScrollFrame(measure, () => {
      hide();
      render();
      syncCycle();
    });

    function measure() {
      if (!root || !hero || !portrait) return;
      hide();
      const children = Array.from(root.children);
      boxes = children.map(child => child.getBoundingClientRect());
      targets = tiles.map(tile => boxes[children.indexOf(tile.parentElement!)]);
      if (reduced.matches) {
        settles.forEach(animation => animation.cancel());
        syncCycle();
        render = () => {};
        tiles.forEach(tile => {
          tile.removeAttribute("style");
          tile.removeAttribute("data-floating");
        });
        return;
      }

      // A resize changes which cells are neighbors, even if the mode stays put.
      if (scheduled === "grid") {
        clearTimeout(timer);
        scheduled = undefined;
      }
      const mobile = innerWidth < 768;
      const source = portrait.getBoundingClientRect();
      const bounds = hero.getBoundingClientRect();
      const copy = copyColumn.getBoundingClientRect();
      const zones = protectedElements.map(element => element.getBoundingClientRect());
      const room = copy.top - bounds.top - document.querySelector("header")!.getBoundingClientRect().bottom;
      batch = Math.min(mobile ? 4 : 6, tiles.length);
      const top = root.getBoundingClientRect().top + scrollY;
      const start = Math.max(0, top - innerHeight - (mobile ? 150 : 0));
      const section = root.closest("section")!;
      const anchor = section.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(section).scrollMarginTop);
      const distance = Math.max(1, Math.min(Math.floor(anchor) - start, innerHeight * .69));
      let last = -1;
      render = (force = false) => {
        const progress = clamp((scrollY - start) / distance);
        const early = clamp(scrollY / (start + distance));
        if (!force && early === last) return;
        last = early;
        if (landed && early < 1) settles.forEach(animation => animation.cancel());
        landed = early === 1;
        root.toggleAttribute("data-landed", landed);
        queue.forEach((index, i) => {
          const tile = tiles[index];
          const target = targets[index];
          const wave = Math.floor(i / batch);
          const spot = heroSpot(source, copy, bounds, room, mobile, i % batch, rolls[i]);
          const { x, y, tilt, size, via } = clearHeroCopy(spot, zones, mobile);
          const delay = wave * (mobile ? .075 : .095) + (i % batch) * .009;
          const elapsed = via === undefined ? progress - delay : early - delay * .55;
          const reveal = wave === 0 ? 1 : clamp(elapsed / .055);
          const t = clamp((elapsed - (wave ? .045 : 0)) / (mobile ? .54 : .62));
          const floating = wave === 0 && t === 0;
          tile.toggleAttribute("data-floating", floating);
          tile.style.willChange = (floating || reveal > 0) && t < 1 ? "transform" : "";
          tile.style.opacity = String(reveal);
          // Route the upper sticker around the copy before descending.
          const down = via === undefined ? t : clamp((t - .18) / .82);
          const across = clamp((down - .52) / .48);
          const fromX = via === undefined ? x : x + (via - x) * clamp(t / .18);
          const dx = fromX - target.left - target.width / 2;
          const dy = y - target.top - target.height / 2;
          const scale = size * (.55 + .45 * reveal) / (target.width - 5);
          const settle = t > .8 ? .06 * Math.sin((t - .8) * Math.PI * 5) : 0;
          tile.style.translate = `${dx * (1 - across) ** 2 * (1 + 2 * across)}px ${dy * (1 - down * down) * (1 - down)}px`;
          tile.style.transform = `rotate(${tilt * (1 - t) ** 2}deg) scale(${scale + (1 - scale) * t + settle})`;
        });
      };
      render();
      syncCycle();
      root.setAttribute("data-ready", "");
    }

    const removeDrag = enableSkillDrag(t, root, status.current!, (keyboard = false) => {
      if (keyboard && !reduced.matches && !landed) {
        root.closest("section")!.scrollIntoView({ block: "start", behavior: "instant" });
        render(true);
      }
      return reduced.matches || landed;
    }, active => {
      dragging = active;
      if (active) settles.forEach(animation => animation.cancel());
      syncCycle();
    }, ({ from, to, dx, dy }) => move(from, to, dx, dy, true),
      () => trackUmamiOnce("skill_drag", { locale }));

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
    const observer = new ResizeObserver(scroll.resize);
    observer.observe(root);
    observer.observe(hero);
    observer.observe(portrait);
    protectedElements.forEach(element => observer.observe(element));
    hero.addEventListener("pointermove", hover);
    hero.addEventListener("pointerleave", hide);
    reduced.addEventListener("change", scroll.resize);
    return () => {
      scroll.dispose();
      removeDrag();
      settles.forEach(animation => animation.cancel());
      visibility.disconnect();
      root.removeEventListener("pointerenter", enter);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("focusin", syncCycle);
      root.removeEventListener("focusout", syncCycle);
      slide?.cancel();
      pause.disconnect();
      document.removeEventListener("visibilitychange", syncCycle);
      clearTimeout(timer);
      pops.forEach(animation => animation.cancel());
      observer.disconnect();
      reduced.removeEventListener("change", scroll.resize);
      hero.removeEventListener("pointermove", hover);
      hero.removeEventListener("pointerleave", hide);
    };
  }, []);
  return { grid, tooltip, order, status };
}

export function Skills() {
  const t = useMessages();
  const [paused, setPaused] = useState(false);
  const { grid, tooltip, order, status } = useSkillLanding();

  return (
    <section tabIndex={-1} id="skills" className="band-cream section-bg py-16 md:py-24" data-paused={paused}>
      <span id="skill-instructions" className="sr-only">
        {t.instructions}
      </span>
      <span ref={status} className="sr-only" role="status" aria-live="polite" aria-atomic="true" />
      <span ref={tooltip} hidden aria-hidden="true" className="pointer-events-none fixed z-30 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink-light shadow-md" />
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <SkillsIntro />
          <div className="skill-grid" ref={grid}>
            {order.map((brand, i) => {
              if (!brand) return <span key={i} aria-hidden="true" />;
              const [cell, name, category] = brand;
              const label = name === "Webflow" ? t.webflow : name === "Kotlin" ? t.kotlin : name;
              return (
                <SkillButton key={name} label={`${label} · ${t[category]}`} className="skill-cell">
                  <span aria-hidden="true" data-tone={cell % 5} data-name={label} className="skill-tile">
                    <SkillIcon monochrome name={name} className="size-3/5" />
                  </span>
                </SkillButton>
              );
            })}
          </div>
        </div>
        <div className="card marquee mt-8 motion-reduce:flex-col motion-reduce:items-start md:mt-10">
          <span className="shrink-0 font-display text-2xl md:text-3xl">{t.plus}</span>
          <div className="min-w-0 motion-safe:overflow-clip">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <ul key={copy} role="list" aria-hidden={copy === 1} className="flex flex-wrap gap-y-2 text-xl motion-reduce:last:hidden md:text-2xl">
                  {concepts.map(([name, Icon]) => (
                    <li key={name} className="flex items-center gap-3 pr-3 md:gap-5 md:pr-5">
                      <span className="skill-tile"><Icon aria-hidden="true" className="size-3/5" /></span>
                      {t[name]}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <SkillButton
            label={paused ? t.play : t.pause}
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
