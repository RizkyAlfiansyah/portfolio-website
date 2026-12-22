"use client";

import { LocaleContext, useMessages } from "@/components/locale";

import Link from "next/link";
import { Children, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectSummary } from "@/lib/projects";

// Runs before the server-rendered cards are parsed, while the page is still static.
const initialFilter = `{
  const root = document.currentScript.parentElement;
  const category = new URLSearchParams(location.search).get("category");
  if (category && root.dataset.categories.split(" ").includes(category)) root.dataset.category = category;
}`;

export function ProjectGrid({ items, children }: {
  items: Pick<ProjectSummary, "slug" | "category">[];
  children: ReactNode;
}) {
  const t = useMessages();
  const locale = useContext(LocaleContext);
  const [selected, setSelected] = useState("");
  const [visible, setVisible] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const animate = useRef(false);
  const counts = new Map<string, number>([["", items.length]]);
  for (const { category } of items) counts.set(category, (counts.get(category) ?? 0) + 1);

  useLayoutEffect(() => {
    function restore() {
      const url = new URL(location.href);
      const value = url.searchParams.get("category");
      const category = items.find(item => item.category === value)?.category ?? "";
      if (value !== null && !category) {
        url.searchParams.delete("category");
        history.replaceState(null, "", url);
      }
      animate.current = false;
      setSelected(category);
      setVisible(category);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [items]);

  useLayoutEffect(() => {
    const list = grid.current;
    if (!list || !animate.current) return;
    const faded = { opacity: 0, transform: "scale(.985)" };
    const full = { opacity: 1, transform: "scale(1)" };
    const leaving = selected !== visible;
    const animation = list.animate(leaving ? [full, faded] : [faded, full], {
      duration: leaving ? 100 : 180, easing: "ease-out", fill: leaving ? "forwards" : "none"
    });
    if (leaving) animation.onfinish = () => setVisible(selected);
    else animate.current = false;
    return () => animation.cancel();
  }, [selected, visible]);

  function select(category: string) {
    if (category === selected) return;
    const url = new URL(location.href);
    if (category) url.searchParams.set("category", category);
    else url.searchParams.delete("category");
    history.pushState(null, "", url);
    animate.current = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!animate.current) setVisible(category);
    setSelected(category);
  }

  if (!items.length) return null;
  const count = counts.get(visible) ?? 0;
  const categoryName = (key: string) => t.categories[key as ProjectSummary["category"]] ?? key;
  return (
    <div data-categories={Array.from(counts.keys()).join(" ")} data-category={visible} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: initialFilter }} />
      <div role="group" aria-label={t.filter}
        className="mb-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:mb-14">
        {Array.from(counts, ([category, total]) => (
          <button key={category} type="button" className="project-chip" data-kind={category}
            aria-pressed={selected === category} onClick={() => select(category)}
            data-umami-event="project_filter" data-umami-event-category={category || "all"} data-umami-event-locale={locale}>
            {category ? categoryName(category) : t.all} <span>({total})</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {t.showing(count, categoryName(visible).toLowerCase())}
      </p>
      <div ref={grid} className="card-list grid origin-top gap-x-10 gap-y-14 md:grid-cols-2 md:pb-12 lg:gap-x-14">
        {Children.map(children, (content, index) => {
          const { slug, category } = items[index];
          if (visible && category !== visible) return null;
          const path = `${t.prefix}/projects/${encodeURIComponent(slug)}`;
          return (
            <article key={slug} data-category={category} className="min-w-0">
              <Link className="card block h-full overflow-hidden p-0" aria-labelledby={`project-${index}`}
                href={visible ? `${path}?category=${encodeURIComponent(visible)}` : path}
                data-umami-event="project_open" data-umami-event-slug={slug} data-umami-event-category={category}
                data-umami-event-from="grid" data-umami-event-locale={locale}>
                {content}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
