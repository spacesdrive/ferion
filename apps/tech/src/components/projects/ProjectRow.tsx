import { ArrowRight } from 'lucide-react';
import type { Project } from '@/data/projects';

export interface ProjectRowProps {
  project: Project;
}

const hostOf = (href: string) => new URL(href).host.replace(/^www\./, '');

// one project per line: logo, name and what it is, then where it lives; the whole row opens the live site
export default function ProjectRow({ project }: ProjectRowProps) {
  const live = project.links.find(link => link.type === 'live');

  return (
    <article className="group relative -mx-4 grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-x-4 gap-y-1 sm:items-center rounded-sm px-4 py-5 transition-colors duration-200 hover:bg-card sm:grid-cols-[2.75rem_minmax(0,1fr)_auto]">
      <img
        src={project.logo}
        alt=""
        width="44"
        height="44"
        loading="lazy"
        decoding="async"
        className="mono-img row-span-2 mt-0.5 size-11 sm:mt-0 rounded-sm border border-rule bg-card object-contain p-1 sm:row-span-1"
      />
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-baseline gap-x-2.5 text-lg font-semibold tracking-[-0.02em]">
          {live ? (
            <a href={live.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
              {project.title}
            </a>
          ) : (
            project.title
          )}
          <span className="label">{project.category}</span>
        </h3>
        <p className="mt-0.5 max-w-[64ch] text-[15px] leading-relaxed text-pretty text-muted-foreground">
          {project.description}
        </p>
      </div>
      {live && (
        <p className="col-start-2 flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground sm:col-start-3">
          {hostOf(live.href)}
          <ArrowRight
            className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </p>
      )}
    </article>
  );
}
