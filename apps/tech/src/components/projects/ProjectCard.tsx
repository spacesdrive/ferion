import { ArrowRight, Check } from 'lucide-react';
import type { Ref } from 'react';
import type { Project } from '@/data/projects';

export interface ProjectCardProps {
  project: Project;
  index: number;
  ref?: Ref<HTMLAnchorElement>;
}

// a step card: what it is and what it does on the left, a picture of its world on the right; the card opens the site
export default function ProjectCard({ project, index, ref }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title}: ${project.summary} Opens the live site.`}
      className="group relative grid w-full overflow-hidden bg-card ring-1 ring-rule transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgb(0_0_0/0.35)] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
    >
      <div className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-7">
        <p className="label">
          {number} / {project.category}
        </p>

        <div className="flex flex-col gap-1.5">
          <h3 className="text-[1.2rem] leading-[1.15] sm:text-[1.35rem] font-semibold tracking-[-0.035em]">{project.title}</h3>
          <p className="text-sm leading-relaxed sm:text-[15px] text-pretty text-muted-foreground">{project.summary}</p>
        </div>

        <ul className="flex flex-col gap-1.5 border-t border-rule pt-4 text-[13.5px] text-body sm:gap-2 sm:pt-5 sm:text-[14.5px]">
          {project.points.map(point => (
            <li key={point} className="flex items-center gap-2.5 sm:whitespace-nowrap">
              <Check className="size-3.5 shrink-0 text-accent" strokeWidth={2.25} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors group-hover:text-accent">
          View live
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>

      <div className="relative aspect-[2/1] overflow-hidden bg-night sm:aspect-auto">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          style={{ objectPosition: project.imagePosition }}
        />
      </div>
    </a>
  );
}
