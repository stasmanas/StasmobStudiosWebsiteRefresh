import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";
import { PreviewImage } from "./preview-image";
import { useCategoryNames, useProjectTexts } from "@/i18n/project-copy";

interface ProjectCardProps {
  project: Project;
  index?: number;
  showIndex?: boolean;
  className?: string;
}

export const ProjectCard = ({ project, index, showIndex = false, className }: ProjectCardProps) => {
  const texts = useProjectTexts();
  const categoryNames = useCategoryNames();
  const text = texts[project.slug];

  return (
    <Link
      to={`/work/${project.slug}`}
      className={cn("group relative block focus-visible:outline-none", className)}
      aria-label={`${project.title} — ${text.tagline}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-500 group-hover:border-accent/60 group-focus-visible:border-accent">
        <PreviewImage
          src={project.cover}
          alt={project.title}
          loading="lazy"
          fit="cover"
          className="h-full w-full"
          imageClassName="transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.02]"
        />
        {showIndex && index !== undefined && (
          <span className="absolute left-4 top-4 inline-flex items-center bg-background/75 px-2 py-1 font-mono text-[9px] tabular-nums uppercase tracking-[0.2em] text-foreground/80 backdrop-blur-sm sm:left-5 sm:top-5">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 border-t border-border/80 bg-background/95 px-4 py-3 backdrop-blur-md transition-colors duration-500 group-hover:border-accent/50 sm:px-5 sm:py-4">
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              {categoryNames[project.category]} · {project.year}
            </p>
            <h3 className="mt-1.5 truncate font-display text-[clamp(1.45rem,2.1vw,1.85rem)] leading-[1.02] tracking-[-0.015em] text-foreground">
              {project.title}
            </h3>
          </div>
          <span className="mb-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground/25 text-foreground transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground transition-colors group-hover:text-foreground/90">
        {text.summary}
      </p>
    </Link>
  );
};
