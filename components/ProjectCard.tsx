import { ProjectCardProps } from "@/interfaces/portfolio";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div
      key={project.id}
      className="group relative flex flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/65 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={project.link}
            className="inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-sm font-medium text-zinc-900 hover:bg-white/90"
          >
            View Project <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold leading-snug">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={project.link}
                className="hover:underline"
              >
                {project.title}
              </Link>
            </h3>
            <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
              {project.category}
            </span>
          </div>
          {project.description && (
            <p className="text-xs text-muted-foreground line-clamp-3">
              {project.description}
            </p>
          )}
        </div>

        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border px-2 py-0.5 text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
