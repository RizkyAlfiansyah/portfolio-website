import Link from "next/link";
import { AnimatedThemeToggle } from "@/components/magicui/animated-theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { ActionIcon } from "@/components/icons";

const resumeUrl = process.env.NEXT_PUBLIC_CV_URL || "/cv-rizky-alfiansyah.pdf";
const sections = ["Skills", "Experience", "Projects", "Contact"];

export function CvLink({ compact = false }: { compact?: boolean }) {
  return (
    <a className={compact ? "icon-button" : "hard-btn"} href={resumeUrl} download
      aria-label="Download CV" title="Download CV">
      <ActionIcon name="download" />
      {!compact && "CV"}
    </a>
  );
}

export function SiteHeader({ detail = false }: { detail?: boolean }) {
  const home = detail ? "/" : "";
  return (
    <header className="shell site-header">
      <div className="site-bar card band-cream flex items-center justify-between px-3 py-1.5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-5 md:py-2.5">
        <Link href={detail ? "/" : "#top"} aria-label="Rizky Alfiansyah, home" title={detail ? "Home" : "Back to top"} className="sticker-link">
          <span className="skill-tile font-display text-lg leading-none">RA</span>
        </Link>
        <nav aria-label="Primary" className="hidden md:col-start-2 md:flex md:gap-3">
          {sections.map((label) => (
            <Link key={label} aria-current={detail && label === "Projects" ? "location" : undefined}
              href={`${home}#${label.toLowerCase()}`} className="nav-item">{label}</Link>
          ))}
        </nav>
        <div className="row-start-1 flex justify-self-end gap-3 md:col-start-3">
          <div className="hidden md:flex"><CvLink compact /></div>
          <AnimatedThemeToggle />
          <MobileMenu home={home} sections={sections} resumeUrl={resumeUrl} />
        </div>
      </div>
    </header>
  );
}
