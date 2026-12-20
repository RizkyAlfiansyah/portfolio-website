"use client";

import { useState } from "react";
import { ActionIcon } from "@/components/icons";
import { SkillIcon } from "@/components/skill-icon";

export function SkillsMarquee({ skills }: { skills: string[] }) {
  const [paused, setPaused] = useState(false);
  const label = paused ? "Play skills ticker" : "Pause skills ticker";
  return (
    <div className="marquee relative motion-reduce:hidden" data-paused={paused}>
      <div className="mr-16 overflow-clip" aria-hidden="true">
        <div className="marquee-track py-3.5">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {skills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-2 px-3 font-display text-2xl uppercase tracking-[0.06em] md:text-3xl">
                  <SkillIcon name={skill} />
                  {skill}
                  <span className="ml-4 size-2 bg-accent-light" />
                </span>
              ))}
            </div>
          ))}
        </div>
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
