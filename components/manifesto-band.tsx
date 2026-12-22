import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import { SectionLabel } from "@/components/section-label";
import { Tear } from "@/components/tear";

export function ManifestoBand({ locale }: { locale: Locale }) {
  const t = messages[locale];
  return (
    <section id="manifesto" aria-labelledby="manifesto-heading" className="mani band-ink section-bg">
      <Tear position="top" fill="var(--band-cream-bg)" />
      <div className="shell">
        <div className="card">
          <SectionLabel number="02">{t.about}</SectionLabel>
          <h2 id="manifesto-heading" className="mani__text">
            {t.intro[0]}<span className="w mk">{t.intro[1]}</span>{t.intro[2]}
          </h2>
          <div className="mt-8 grid gap-5 text-lg leading-relaxed text-[var(--band-muted)] md:grid-cols-2 md:gap-14">
            {t.paragraphs.map(text => <p key={text}>{text}</p>)}
          </div>
        </div>
      </div>
      <Tear position="bottom" fill="var(--band-cream-bg)" />
    </section>
  );
}
