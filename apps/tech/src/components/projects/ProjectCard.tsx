import { ArrowRight } from 'lucide-react';
import type { Ref } from 'react';
import type { Project } from '@/data/projects';

export interface ProjectCardProps {
  project: Project;
  index: number;
  ref?: Ref<HTMLAnchorElement>;
}

// a step card: the story on the left, the live site on the right; the whole card opens the site
export default function ProjectCard({ project, index, ref }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title}: ${project.description} Opens the live site.`}
      className="group relative grid w-full overflow-hidden bg-card ring-1 ring-rule transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgb(0_0_0/0.35)] sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]"
    >
      <div className="flex min-h-[17rem] flex-col justify-between gap-10 p-7 sm:min-h-[19.5rem]">
        <p className="label">
          {number} / {project.category}
        </p>
        <div className="flex flex-col gap-2.5">
          <h3 className="text-[1.35rem] leading-[1.15] font-semibold tracking-[-0.035em]">{project.title}</h3>
          <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-accent">
            View live
            <ArrowRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-marker sm:aspect-auto">
        <img
          src={project.image}
          alt=""
          width="1440"
          height="900"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>
    </a>
  );
}
