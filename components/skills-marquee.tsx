"use client";

import { useState } from "react";
import { ActionIcon } from "@/components/icons";

export function SkillsMarquee({ skills }: { skills: string[] }) {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Play skills ticker" : "Pause skills ticker";
  return (
    <div className="marquee relative motion-reduce:hidden" data-paused={paused}>
      <div className="marquee-track py-3.5" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {skills.map((skill) => (
              <span key={skill} className="inline-flex items-center gap-6 px-3 font-display text-2xl uppercase tracking-[0.06em] md:text-3xl">
                {skill}
                <span className="h-2 w-2 bg-accent-light" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        className="icon-button absolute right-3 top-2"
        aria-label={label}
        title={label}
      >
        <ActionIcon name={paused ? "play" : "pause"} />
      </button>
    </div>
  );
}
