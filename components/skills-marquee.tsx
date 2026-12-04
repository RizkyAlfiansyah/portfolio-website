"use client";

import { useState } from "react";

interface SkillsMarqueeProps {
  skills: string[];
}

/**
 * Full-width scrolling skills ticker with keyboard-accessible pause control (WCAG 2.2.2)
 * and automatic stop under prefers-reduced-motion.
 */
export function SkillsMarquee({ skills }: SkillsMarqueeProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee-band" aria-label="Skills overview">
      <div className="shell flex items-center justify-between gap-4 pb-2.5 pt-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--band-muted)]">
          Full Stack Toolkit
        </span>
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center border border-[var(--band-line)] bg-[var(--band-surface)] px-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--band-ink)] transition-colors hover:bg-accent-light hover:text-[#1a1a1a]"
        >
          {paused ? "Play ticker" : "Pause ticker"}
        </button>
      </div>
      <div className="marquee py-3.5" data-paused={paused ? "true" : "false"}>
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">
            {skills.map((skill) => (
              <span
                key={`a-${skill}`}
                className="inline-flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-[0.06em] text-[var(--band-ink)] md:text-3xl"
              >
                {skill}
                <span
                  className="inline-block h-2 w-2 shrink-0 bg-accent-light"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {skills.map((skill) => (
              <span
                key={`b-${skill}`}
                className="inline-flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-[0.06em] text-[var(--band-ink)] md:text-3xl"
              >
                {skill}
                <span className="inline-block h-2 w-2 shrink-0 bg-accent-light" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
