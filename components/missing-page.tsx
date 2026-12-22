import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import Link from "next/link";
import { ActionIcon } from "@/components/icons";
import { Tear } from "@/components/tear";

export default function MissingPage({ locale, project }: { locale: Locale; project?: boolean }) {
  const t = messages[locale];
  return (
    <main className="band-cream grid min-h-svh items-center">
      <div className="band-ink section-bg py-24 md:py-36">
        <Tear position="top" fill="var(--band-cream-bg)" />
        <div className="shell">
          <div className="card">
            <span className="folio">{t.portfolio} / 404</span>
            <h1 className="ttl my-6">{project ? t.missing : t.missingPage}</h1>
            <p className="mb-6">{t.explain}</p>
            <Link href={t.homePath + "#projects"} className="icon-button" aria-label={t.back} title={t.back}>
              <ActionIcon name="back" />
            </Link>
          </div>
        </div>
        <Tear position="bottom" fill="var(--band-cream-bg)" />
      </div>
    </main>
  );
}
