import { ArrowRight, Check } from 'lucide-react';
import type { Ref } from 'react';
import { websitePath } from '@/data/navigation';
import type { Site } from '@/types/content';
import SiteClip from './SiteClip';

export interface SiteFlowCardProps {
  site: Site;
  index: number;
  ref?: Ref<HTMLAnchorElement>;
}

// a step card: what the site is and what it does on the left, its hero playing on the right; the card opens its page
export default function SiteFlowCard({ site, index, ref }: SiteFlowCardProps) {
  const number = String(index + 1).padStart(2, '0');
  const host = new URL(site.url).host;

  return (
    <a
      ref={ref}
      href={websitePath(site.slug)}
      aria-label={`${site.name}: ${site.description}`}
      className="group relative grid w-full overflow-hidden rounded-3xl border border-line bg-card transition-[box-shadow,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-34px_rgb(0_0_0/0.35)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]"
    >
      <div className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-8">
        <p className="font-mono text-xs tracking-[0.08em] text-muted uppercase">
          ({number}) / {site.category}
        </p>

        <div className="flex flex-col gap-2">
          <h3 className="text-[1.45rem] leading-[1.1] sm:text-[1.75rem] font-medium tracking-[-0.03em]">{site.name}</h3>
          <p className="text-sm leading-relaxed sm:text-[15px] text-pretty text-muted">{site.description}</p>
        </div>

        <ul className="flex flex-col gap-2 border-t border-line pt-4 text-[13.5px] sm:gap-2.5 sm:pt-5 sm:text-[15px]">
          {site.points.map(point => (
            <li key={point} className="flex items-center gap-2.5 sm:whitespace-nowrap">
              <Check className="size-3.5 shrink-0 text-sky" strokeWidth={2.5} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <span className="font-mono text-xs text-muted">{host}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors group-hover:text-sky">
            View project
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* the clip is filmed at 16:10, so its frame keeps that shape and nothing in it is ever cropped */}
      <div className="flex items-center border-line bg-mist p-2.5 max-lg:border-t sm:p-5 lg:border-l">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl shadow-[0_18px_40px_-24px_rgb(0_0_0/0.4)] ring-1 ring-line transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]">
          <SiteClip base={site.clip} name={site.name} />
        </div>
      </div>
    </a>
  );
}
