import FlowLines from '@ferion/ui/flow/FlowLines.tsx';
import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { useRef } from 'react';
import type { Site } from '@/types/content';
import SiteFlowCard from './SiteFlowCard';

export interface SiteFlowProps {
  sites: Site[];
}

// the sites as a prototype flow: cards zig-zag down the page, each line naming the next one
export default function SiteFlow({ sites }: SiteFlowProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>(sites.map(() => null));
  const labels = sites.slice(1).map(site => `Next: ${site.name}`);

  return (
    // phones get narrower cards with more room between them, so each "Next" line has space to breathe
    <div ref={areaRef} className="relative mt-14 flex flex-col gap-32 sm:gap-24 lg:gap-36">
      <FlowLines areaRef={areaRef} cardsRef={cardsRef} labels={labels} />
      {sites.map((site, index) => (
        <Reveal
          key={site.slug}
          className={`relative w-[92%] self-center sm:w-full lg:w-[min(66rem,80%)] ${index % 2 === 1 ? 'lg:self-end' : 'lg:self-start'}`}
        >
          <SiteFlowCard
            site={site}
            index={index}
            ref={node => {
              cardsRef.current[index] = node;
            }}
          />
        </Reveal>
      ))}
    </div>
  );
}
