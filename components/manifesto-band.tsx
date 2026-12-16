import { SectionLabel } from "@/components/section-label";
import { Tear } from "@/components/tear";

export function ManifestoBand() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-heading" className="mani band-ink">
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="shell">
        <SectionLabel number="01">About</SectionLabel>
        <h2 id="manifesto-heading" className="mani__text">
          I build tools for finance teams to send <span className="w mk">invoices,</span>
          track expenses, manage transactions and run financial reports.
        </h2>
        <div className="mt-8 grid gap-5 text-lg leading-relaxed text-[var(--band-muted)] md:grid-cols-2 md:gap-14">
          <p>
            At Palm Code, I work on the finance module of an ERP system. I review screen designs
            with the team and connect the interface to RESTful APIs. On other projects, I’ve used
            third-party APIs like Google Maps and Airtable to put property listings on a map.
          </p>
          <p>
            I also build AI features into web apps. I design prompts, call LLM APIs and parse
            the structured responses so the app can automate the next steps in a user’s workflow.
            I’ve worked remotely with teams in Indonesia and the United States.
          </p>
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
    </section>
  );
}
