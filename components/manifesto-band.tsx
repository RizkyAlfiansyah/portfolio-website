import { SectionLabel } from "@/components/section-label";
import { Tear } from "@/components/tear";

export function ManifestoBand() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-heading" className="mani band-ink section-bg">
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="shell">
        <div className="card">
          <SectionLabel number="02">About</SectionLabel>
          <h2 id="manifesto-heading" className="mani__text">
            I build fast web apps and put <span className="w mk">language models</span> to work inside them.
          </h2>
          <div className="mt-8 grid gap-5 text-lg leading-relaxed text-[var(--band-muted)] md:grid-cols-2 md:gap-14">
            <p>
              I design and ship client frontends
              with React, Next.js, TypeScript and Tailwind CSS. To automate
              routine tasks, I write prompts, call LLM APIs and parse structured
              responses. My ERP screens use REST APIs so finance teams can invoice
              clients, track expenses, run reports and manage transactions.
            </p>
            <p>
              I’ve also worked on education and procurement platforms. In my own app,
              DartClip, I send a video transcript to an LLM and turn the timestamps
              it returns into suggested clips. Editors can skip straight to the
              highlights. I built WFC Spot so remote workers can filter a map of
              Bali for cafés with Wi-Fi and power outlets.
            </p>
          </div>
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
    </section>
  );
}
