"use client";

import { Children, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectSummary } from "@/lib/projects";

export function ProjectGrid({ categories, children }: {
  categories: ProjectSummary["category"][];
  children: ReactNode;
}) {
  const [selected, setSelected] = useState("");
  const [visible, setVisible] = useState("");
  const grid = useRef<HTMLDivElement>(null);
  const animate = useRef(false);
  const counts = new Map<string, number>([["", categories.length]]);
  for (const category of categories) counts.set(category, (counts.get(category) ?? 0) + 1);

  useLayoutEffect(() => {
    function restore() {
      const value = new URLSearchParams(location.search).get("category");
      const category = categories.find(item => item === value) ?? "";
      animate.current = false;
      setSelected(category);
      setVisible(category);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [categories]);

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

  if (!categories.length) return null;
  const count = counts.get(visible);
  return (
    <>
      <div role="group" aria-label="Filter projects by category"
        className="mb-10 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:mb-14">
        {Array.from(counts, ([category, total]) => (
          <button key={category} type="button" className="project-chip" data-kind={category}
            aria-pressed={selected === category} onClick={() => select(category)}>
            {category || "All"} <span>({total})</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {count} {visible} {count === 1 ? "project" : "projects"}
      </p>
      <div ref={grid} className="card-list grid origin-top gap-x-10 gap-y-14 md:grid-cols-2 md:pb-12 lg:gap-x-14">
        {Children.toArray(children).filter((_, index) => !visible || categories[index] === visible)}
      </div>
    </>
  );
}
