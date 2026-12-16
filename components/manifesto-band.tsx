import { SectionLabel } from "@/components/section-label";
import { Tear } from "@/components/tear";

export function ManifestoBand() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-heading" className="mani band-ink">
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="shell">
        <SectionLabel number="01">About</SectionLabel>
        <h2 id="manifesto-heading" className="mani__text">
          I build fast web apps and put <span className="w mk">language models</span> to work inside them.
        </h2>
        <div className="mt-8 grid gap-5 text-lg leading-relaxed text-[var(--band-muted)] md:grid-cols-2 md:gap-14">
          <p>
            In DartClip, I send a video transcript to an LLM and turn the timestamps
            it returns into suggested clips. Editors can review the highlights without
            scrubbing through the whole recording.
          </p>
          <p>
            I design each screen around the task at hand. On WFC Spot, remote workers
            can filter a map of Bali for cafés with Wi-Fi and power outlets. In Kaffah’s
            ERP, staff can check how many sessions went into each mentor’s pay.
          </p>
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
    </section>
  );
}
