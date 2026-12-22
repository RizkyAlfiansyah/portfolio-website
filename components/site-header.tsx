import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import { LanguageSwitch } from "./locale";
import Link from "next/link";
import { AnimatedThemeToggle } from "@/components/magicui/animated-theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { ActionIcon } from "@/components/icons";

const resumeUrl = process.env.NEXT_PUBLIC_CV_URL || "/cv-rizky-alfiansyah.pdf";

export function CvLink({ locale, compact = false, location = "navbar" }: {
  locale: Locale;
  compact?: boolean;
  location?: "navbar" | "hero" | "contact" | "mobile_menu";
}) {
  const t = messages[locale];
  return (
    <a className={compact ? "icon-button" : "hard-btn"} href={resumeUrl} download
      aria-label={t.download} title={t.download}
      data-umami-event="cv_download" data-umami-event-location={location} data-umami-event-locale={locale}>
      <ActionIcon name="download" />
      {!compact && "CV"}
    </a>
  );
}

export function SiteHeader({ locale, detail = false }: { locale: Locale; detail?: boolean }) {
  const t = messages[locale];
  const home = detail ? t.homePath : "";
  return (
    <header className="shell site-header">
      <div className="site-bar card band-cream flex items-center justify-between px-3 py-1.5 md:grid md:grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] md:px-5 md:py-2.5">
        <Link href={detail ? t.homePath : "#top"} aria-label={`Rizky Alfiansyah, ${t.home}`} title={detail ? t.home : t.top} className="sticker-link">
          <span className="skill-tile font-display text-lg leading-none">RA</span>
        </Link>
        <nav aria-label={t.primary} className="hidden md:justify-self-center md:col-start-2 md:flex md:gap-3">
          {Object.entries(t.nav).map(([name, label]) => (
            <Link key={label} aria-current={detail && name === "projects" ? "location" : undefined}
              href={`${home}#${name}`} className="nav-item">{label}</Link>
          ))}
        </nav>
        <div className="row-start-1 flex justify-self-end gap-3 md:col-start-3">
          <div className="hidden md:flex"><CvLink locale={locale} compact location="navbar" /></div>
          <LanguageSwitch />
          <AnimatedThemeToggle />
          <MobileMenu home={home} resumeUrl={resumeUrl} />
        </div>
      </div>
    </header>
  );
}
