import { Globe } from 'lucide-react';
import type { Project } from '@/data/projects';

export interface ProjectCardProps {
  project: Project;
}

const hostOf = (href: string) => new URL(href).host.replace(/^www\./, '');

// a preview panel with the logo, then the name, a one-line description and the live address
export default function ProjectCard({ project }: ProjectCardProps) {
  const live = project.links.find(link => link.type === 'live');

  return (
    <article className="panel group relative flex h-full flex-col transition-colors hover:border-line">
      <div className="relative grid h-36 place-items-center border-b border-rule bg-background">
        <div aria-hidden="true" className="hero-dots absolute inset-0" />
        <span className="label absolute top-3 left-3.5">{project.category}</span>
        <img
          src={project.logo}
          alt=""
          width="56"
          height="56"
          loading="lazy"
          decoding="async"
          className="mono-img relative size-14 rounded-sm border border-rule bg-card object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-semibold tracking-[-0.02em]">
          {live ? (
            <a href={live.href} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">{project.description}</p>
        {live && (
          <p className="mt-auto flex items-center gap-1.5 pt-3 font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground">
            <Globe className="size-3.5" aria-hidden="true" />
            {hostOf(live.href)}
          </p>
        )}
      </div>
    </article>
  );
}
