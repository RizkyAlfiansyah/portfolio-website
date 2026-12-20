import Link from "next/link";
import { ActionIcon } from "@/components/icons";
import { Tear } from "@/components/tear";

export default function ProjectNotFound() {
  return (
    <main className="band-cream grid min-h-svh items-center">
      <div className="band-ink section-bg py-24 md:py-36">
        <Tear position="top" fill="var(--band-cream-bg)" />
        <div className="shell">
          <div className="card">
            <span className="folio">Portfolio / 404</span>
            <h1 className="ttl my-6">Project unavailable</h1>
            <p className="mb-6">I couldn’t find this page. Browse my published projects instead.</p>
            <Link href="/#projects" className="icon-button" aria-label="Back to projects" title="Back to projects">
              <ActionIcon name="back" />
            </Link>
          </div>
        </div>
        <Tear position="bottom" fill="var(--band-cream-bg)" />
      </div>
    </main>
  );
}
