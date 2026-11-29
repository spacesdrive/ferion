import cn from '@ferion/ui/lib/cn.ts';
import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { Maximize2 } from 'lucide-react';
import type { Hackathon } from '@/data/hackathons';

export interface HackathonItemProps {
  item: Hackathon;
  onOpenPhoto: (item: Hackathon) => void;
}

// the event photo opens full size; under it the placement, the project and what we built
export default function HackathonItem({ item, onOpenPhoto }: HackathonItemProps) {
  const isPlacement = item.placement !== null;

  return (
    <Reveal as="li" className="flex flex-col gap-4">
      <button
        type="button"
        onClick={() => onOpenPhoto(item)}
        aria-label={`View photo from ${item.event} ${item.year}`}
        className="group relative block overflow-hidden rounded-sm border border-rule bg-card"
      >
        <img
          src={item.photo}
          alt=""
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-sm bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="size-3.5" aria-hidden="true" />
        </span>
      </button>

      <div className="flex flex-col gap-2">
        <p className="label">
          <time dateTime={item.year}>{item.year}</time>
          {item.location && <> · {item.location}</>}
        </p>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <h3 className="text-lg font-semibold tracking-[-0.02em]">{item.event}</h3>
          <span
            className={cn(
              'rounded-sm px-1.5 py-0.5 font-mono text-[11px] font-medium tracking-[0.04em] uppercase',
              isPlacement ? 'bg-accent text-white dark:text-background' : 'border border-line text-body',
            )}
          >
            {item.result}
          </span>
        </div>
        <p className="text-[15px] text-body">
          Project: <span className="font-medium text-foreground">{item.project}</span>
        </p>
        <p className="max-w-[62ch] text-[15px] leading-relaxed text-pretty text-muted-foreground">{item.description}</p>
      </div>
    </Reveal>
  );
}
