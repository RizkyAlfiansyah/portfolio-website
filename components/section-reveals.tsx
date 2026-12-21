"use client";

import { useLayoutEffect } from "react";
import { onScrollFrame } from "@/components/scroll-frame";

function pose(element: HTMLElement) {
  if (element.matches(".lbl")) {
    return (t: number) => {
      const settle = Math.sin(Math.PI * t);
      return `scale(${.78 + .22 * t + .12 * settle}) rotate(${-8 * (1 - t) + 5 * settle}deg)`;
    };
  }
  if (element.matches(".card")) {
    return (t: number) => `translateY(${-10 * (1 - t) + 5 * Math.sin(Math.PI * t)}px)`;
  }
  return (t: number) => `translateY(${14 * (1 - t)}px)`;
}

export function SectionReveals() {
  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = () => document.querySelectorAll<HTMLElement>(
      "main .lbl, main h2, main .card:not(.marquee), footer .card, #top footer .folio"
    );
    let updates: ((y: number) => void)[] = [];

    function clear() {
      updates = [];
      for (const { style } of elements()) {
        style.opacity = "";
        style.transform = "";
      }
    }

    function render() {
      const y = scrollY;
      for (const update of updates) update(y);
    }

    function measure() {
      // Remove our transforms before measuring nested labels and headings.
      clear();
      if (reduced.matches || !innerHeight) return;
      const height = innerHeight;
      const bottom = document.documentElement.scrollHeight - height;
      const y = scrollY;
      let previousCard = -Infinity;
      let stagger = 0;
      try {
        for (const element of elements()) {
          const rect = element.getBoundingClientRect();
          const top = rect.top + y;
          if (!rect.height || !Number.isFinite(top) || top < height) continue;
          let delay = 0;
          if (element.matches(".card")) {
            stagger = Math.abs(top - previousCard) < height * .15 ? Math.min(stagger + 1, 3) : 0;
            previousCard = top;
            delay = stagger * .035;
          }
          // The footer can never reach the usual 60% landing line.
          const end = Math.min(bottom, top - height * .6);
          const start = end - height * (.3 - delay);
          if (start < 0) continue;
          const transform = pose(element);
          let last = -1;
          updates.push(scroll => {
            const progress = Math.max(0, Math.min(1, (scroll - start) / (end - start)));
            if (progress === last) return;
            last = progress;
            const t = progress * progress * (3 - 2 * progress);
            element.style.opacity = t === 1 ? "" : String(t);
            element.style.transform = t === 1 ? "" : transform(t);
          });
        }
        render();
      } catch {
        clear();
      }
    }

    // Let the browser restore history instantly before enabling smooth anchors.
    const html = document.documentElement;
    const enableAnchors = () => html.classList.add("scroll-ready");
    if (document.readyState === "complete") enableAnchors();
    else window.addEventListener("pageshow", enableAnchors);

    const scroll = onScrollFrame(measure, render);
    const observer = new ResizeObserver(scroll.resize);
    observer.observe(document.body);
    const grid = document.querySelector("#projects .card-list");
    const cards = new MutationObserver(scroll.resize);
    if (grid) cards.observe(grid, { childList: true });
    reduced.addEventListener("change", scroll.resize);
    measure();
    return () => {
      window.removeEventListener("pageshow", enableAnchors);
      html.classList.remove("scroll-ready");
      scroll.dispose();
      observer.disconnect();
      cards.disconnect();
      reduced.removeEventListener("change", scroll.resize);
      clear();
    };
  }, []);
  return null;
}
