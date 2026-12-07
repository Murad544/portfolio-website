import { RetroIcon } from "@/shared/components";
import type { IProjectItem } from "@/shared/types";
import { cn } from "@/shared/utils";
import { projectCardStyles } from "./ProjectCard.styles";

export interface IProjectCardProps {
  project: IProjectItem;
  selected: boolean;
  onSelect: (project: IProjectItem) => void;
}

export function ProjectCard({
  project,
  selected,
  onSelect,
}: IProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className={cn(
        projectCardStyles.card,
        selected && projectCardStyles.cardSelected,
      )}
    >
      <div className={projectCardStyles.header}>
        <div className={projectCardStyles.titleRow}>
          <RetroIcon name={project.icon} size={22} />
          <div className="min-w-0">
            <div className={projectCardStyles.name}>{project.name}</div>
            <div className="text-[10px] font-mono-retro opacity-75">
              {project.category} · {project.year}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {project.featured && (
            <span className={projectCardStyles.badgeFeatured}>★</span>
          )}
          <span className={projectCardStyles.badgeLive}>{project.status}</span>
        </div>
      </div>

      <p className={projectCardStyles.desc}>{project.shortDescription}</p>

      <div className={projectCardStyles.tags}>
        {project.techStack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className={
              selected ? projectCardStyles.tagSelected : projectCardStyles.tag
            }
          >
            {tech}
          </span>
        ))}
      </div>
    </button>
  );
}
