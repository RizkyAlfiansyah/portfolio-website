"use client";

import { useEffect, useRef } from "react";
import { SectionLabel } from "@/components/section-label";
import { Tear } from "@/components/tear";

type Token = {
  text: string;
  mark?: boolean;
  strike?: boolean;
};

const manifestoTokens: Token[] = [
  { text: "Building" },
  { text: "responsive" },
  { text: "UI," },
  { text: "ERP" },
  { text: "systems," },
  { text: "and" },
  { text: "data" },
  { text: "dashboards" },
  { text: "with" },
  { text: "React,", mark: true },
  { text: "Next.js,", mark: true },
  { text: "and" },
  { text: "TypeScript.", mark: true },
  { text: "Turning" },
  { text: "static", strike: true },
  { text: "designs" },
  { text: "into" },
  { text: "structured" },
  { text: "codebases" },
  { text: "and" },
  { text: "API" },
  { text: "workflows," },
  { text: "remote" },
  { text: "from" },
  { text: "Denpasar," },
  { text: "Bali." }
];

/**
 * Scroll-driven word-reveal manifesto band inspired by Apocalypse Coffee (.mani).
 * Desktop + motion-enabled: sticky pinned 240vh band lighting words from opacity 0.14 to 1
 * and drawing the orange --xp strike bar on scroll.
 * Mobile, reduced-motion, and SSR / JS-off: unpinned, fully visible at opacity 1.
 */
export function ManifestoBand() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const strikeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 768px)");

    let rafId = 0;

    const resetStatic = () => {
      section.removeAttribute("data-mani-active");
      for (const el of wordRefs.current) {
        if (el) el.style.opacity = "";
      }
      if (strikeRef.current) {
        strikeRef.current.style.setProperty("--xp", "1");
      }
    };

    const update = () => {
      rafId = 0;
      if (mqReduce.matches || !mqDesktop.matches) {
        resetStatic();
        return;
      }

      section.setAttribute("data-mani-active", "true");

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const raw = -rect.top / scrollable;
      const progress = Math.max(0, Math.min(1, raw));

      const total = manifestoTokens.length;
      const revealSpan = 0.86;
      const wordWindow = 0.08;

      for (let i = 0; i < total; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        const threshold = (i / total) * revealSpan;
        const local = Math.max(0, Math.min(1, (progress - threshold) / wordWindow));
        const opacity = progress >= 0.94 ? 1 : 0.14 + local * 0.86;
        el.style.opacity = opacity.toFixed(3);
      }

      if (strikeRef.current) {
        const strikeIndex = manifestoTokens.findIndex((t) => t.strike);
        const start = (strikeIndex / total) * revealSpan;
        const xp =
          progress >= 0.94
            ? 1
            : Math.max(0, Math.min(1, (progress - start) / 0.14));
        strikeRef.current.style.setProperty("--xp", xp.toFixed(3));
      }
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    mqReduce.addEventListener("change", onScrollOrResize);
    mqDesktop.addEventListener("change", onScrollOrResize);

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      mqReduce.removeEventListener("change", onScrollOrResize);
      mqDesktop.removeEventListener("change", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="mani band-ink relative"
    >
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="mani__pin">
        <div className="shell text-center">
          <SectionLabel number="01">Focus</SectionLabel>
          <h2 id="manifesto-heading" className="sr-only">
            Frontend Engineering Focus
          </h2>
          <p className="mani__text">
            {manifestoTokens.map((token, idx) => (
              <span key={`${token.text}-${idx}`}>
                <span
                  ref={(node) => {
                    wordRefs.current[idx] = node;
                  }}
                  className={
                    token.strike
                      ? "w w--x"
                      : token.mark
                        ? "w mk"
                        : "w"
                  }
                >
                  {token.strike ? (
                    <span ref={strikeRef} className="x">
                      {token.text}
                    </span>
                  ) : (
                    token.text
                  )}
                </span>
                {idx < manifestoTokens.length - 1 ? " " : null}
              </span>
            ))}
          </p>
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
    </section>
  );
}
