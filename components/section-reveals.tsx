"use client";

import { useLayoutEffect } from "react";

const sticker = [
  { opacity: 0, transform: "scale(.78) rotate(-8deg)" },
  { opacity: 1, transform: "scale(1.04) rotate(2deg)", offset: .68 },
  { transform: "none" }
];
const heading = [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }];
const card = [
  { opacity: 0, transform: "translateY(-10px)" },
  { opacity: 1, transform: "translateY(2px)", offset: .72 },
  { transform: "none" }
];

export function SectionReveals() {
  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

    const running = new Map<Element, Animation>();
    let initial = true;
    const observer = new IntersectionObserver(entries => {
      let stagger = 0;
      for (const entry of entries) {
        const el = entry.target;
        // History restoration can run after layout but before the first sample.
        if (initial && entry.boundingClientRect.top < innerHeight) {
          observer.unobserve(el);
          continue;
        }
        if (!entry.isIntersecting || entry.intersectionRatio < .15) continue;
        observer.unobserve(el);
        if (entry.boundingClientRect.bottom <= 0 || el.matches(":focus-within")) continue;

        const label = el.matches(".lbl");
        const panel = el.matches(".card");
        const delay = label ? 0 : panel ? Math.min(300, 100 + stagger++ * 65) : 60;
        // Nothing is hidden while waiting for the observer. Only a running
        // animation can change opacity, and it never retains the first frame.
        const animation = el.animate(label ? sticker : panel ? card : heading, {
          duration: 470, delay, easing: "cubic-bezier(.22,.72,.32,1)", fill: "backwards"
        });
        running.set(el, animation);
        animation.onfinish = () => running.delete(el);
      }
      initial = false;
    }, { threshold: .15, rootMargin: "0px 0px 72px" });

    const elements = document.querySelectorAll(
      "main .lbl, main h2, main .card:not(.marquee), footer .card, #top footer .folio"
    );
    for (const el of elements) {
      if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
    }

    function showDestination() {
      const target = document.getElementById(location.hash.slice(1));
      if (!target?.matches("section, article")) return;
      for (const el of elements) {
        if (!target.contains(el)) continue;
        observer.unobserve(el);
        running.get(el)?.cancel();
        running.delete(el);
      }
    }
    function stop() {
      observer.disconnect();
      running.forEach(animation => animation.cancel());
      running.clear();
    }
    // A smooth history restore would pass through off-screen sections after
    // the first observer sample. Keep ordinary same-page anchors smooth.
    const html = document.documentElement;
    html.style.scrollBehavior = "auto";
    const restore = () => html.style.removeProperty("scroll-behavior");
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(restore); });
    showDestination();
    window.addEventListener("hashchange", showDestination);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      cancelAnimationFrame(frame);
      restore();
      window.removeEventListener("hashchange", showDestination);
      reduced.removeEventListener("change", stop);
    };
  }, []);
  return null;
}
