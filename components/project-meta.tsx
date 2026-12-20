import type { ProjectSummary } from "@/lib/projects";
import { ActionIcon } from "@/components/icons";
import { SkillIcon } from "@/components/skill-icon";

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  return (
    <div className="folio flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="tag -mx-[5px] border px-1 py-1">{project.category}</span>
      {project.period && <span>{project.period}</span>}
      <span className="tag inline-flex items-center gap-1.5 border px-2 py-1">
        {project.projectStatus === "private" && <ActionIcon name="lock" />}
        {project.projectStatus.replace("-", " ")}
      </span>
    </div>
  );
}

export function TechStack({ items, limit = items.length }: { items: string[]; limit?: number }) {
  return items.length ? (
    <ul className="flex flex-wrap items-center gap-2 font-mono text-xs">
      {items.slice(0, limit).map((item) => (
        <li className="tag flex max-w-full items-center gap-1.5 border px-2 py-1" key={item}>
          <SkillIcon name={item} className="size-5 shrink-0 rounded-sm bg-white p-0.5" />
          <span className="[overflow-wrap:anywhere]">{item}</span>
        </li>
      ))}
      {items.length > limit && <li className="py-1">+{items.length - limit}</li>}
    </ul>
  ) : null;
}
