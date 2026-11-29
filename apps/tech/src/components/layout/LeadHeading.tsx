import Reveal from '@ferion/ui/motion/Reveal.tsx';
import type { ReactNode } from 'react';
import useGuide from '@/hooks/useGuide';

export interface LeadHeadingProps {
  id: string;
  index: string;
  label: string;
  intro?: string;
  children: ReactNode;
}

// a large heading above a full-width section, with design guides drawn under it
export default function LeadHeading({ id, index, label, intro, children }: LeadHeadingProps) {
  const titleRef = useGuide<HTMLHeadingElement>();

  return (
    <Reveal className="flex max-w-[48rem] flex-col gap-4">
      <span className="label">
        {index} · {label}
      </span>
      <h2
        ref={titleRef}
        id={`${id}-heading`}
        className="w-fit text-[clamp(2rem,4.2vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-balance"
      >
        {children}
      </h2>
      {intro && <p className="max-w-[46ch] text-base leading-relaxed text-pretty text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}
