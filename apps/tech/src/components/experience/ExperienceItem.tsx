import { ChevronRight } from 'lucide-react';
import type { Experience } from '@/data/experience';
import { formatDuration, formatMonth } from '@/lib/formatDate';

export interface ExperienceItemProps {
  item: Experience;
}

// one role per row: the dates in a narrow column, then the role, the company and what I did
export default function ExperienceItem({ item }: ExperienceItemProps) {
  const isCurrent = item.end === null;

  return (
    <article className="-mx-4 grid gap-4 rounded-sm px-4 py-8 transition-colors duration-200 hover:bg-card sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8">
      <dl className="flex flex-col gap-1 font-mono text-xs tracking-[0.04em] text-muted-foreground uppercase sm:pt-1.5">
        <div>
          <dt className="sr-only">Period</dt>
          <dd>
            <time dateTime={item.start}>{formatMonth(item.start)}</time> to{' '}
            {item.end ? <time dateTime={item.end}>{formatMonth(item.end)}</time> : 'Present'}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Duration</dt>
          <dd>{formatDuration(item.start, item.end)}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={item.logo}
            alt=""
            width="40"
            height="40"
            loading="lazy"
            decoding="async"
            className="size-10 shrink-0 rounded-sm border border-rule bg-card object-contain p-1"
          />
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-x-2.5 text-lg leading-snug font-semibold tracking-[-0.02em]">
              {item.role}
              {isCurrent && (
                <span className="rounded-sm bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] font-medium text-accent tracking-[0.06em] uppercase">
                  Now
                </span>
              )}
            </h3>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link text-[15px] text-muted-foreground"
            >
              {item.company}
            </a>
          </div>
        </div>

        <ul className="flex flex-col gap-2.5">
          {item.highlights.map(point => (
            <li key={point} className="flex max-w-[72ch] gap-2.5 text-[16px] leading-[1.65] text-pretty text-body">
              <ChevronRight aria-hidden="true" className="mt-[0.32em] size-4 shrink-0 text-muted-foreground" />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
