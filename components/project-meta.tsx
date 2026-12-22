import { indonesianPeriod } from "@/lib/messages/id";
import { messages } from "@/lib/messages";
import type { Locale } from "@/lib/locale";
import type { ProjectSummary } from "@/lib/projects";
import { ActionIcon } from "@/components/icons";
import { SkillIcon } from "@/components/skill-icon";

export function ProjectMeta({ project, locale }: { project: ProjectSummary; locale: Locale }) {
  const t = messages[locale];
  return (
    <div className="folio flex flex-wrap items-center gap-3">
      <span className="project-chip" data-kind={project.category}>{t.categories[project.category]}</span>
      <span className="project-chip" data-kind={project.projectStatus}>
        {project.projectStatus === "private" && <ActionIcon name="lock" />}
        {t.status[project.projectStatus]}
      </span>
      {project.period && <span className="inline-flex items-center gap-2"><ActionIcon name="calendar" />{locale === "id" ? indonesianPeriod(project.period) : project.period}</span>}
    </div>
  );
}

export function TechStack({ items, limit = items.length }: { items: string[]; limit?: number }) {
  return items.length ? (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-xs">
      {items.slice(0, limit).map((item) => (
        <li className="flex max-w-full items-center gap-2.5" key={item}>
          <span className="skill-tile size-8 shrink-0">
            <SkillIcon name={item} monochrome className="size-5" />
          </span>
          <span className="[overflow-wrap:anywhere]">{item}</span>
        </li>
      ))}
      {items.length > limit && <li className="py-1">+{items.length - limit}</li>}
    </ul>
  ) : null;
}
