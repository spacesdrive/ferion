import Reveal from '@ferion/ui/motion/Reveal.tsx';
import type { ReactNode } from 'react';

export interface SectionHeadingProps {
  id: string;
  index: string;
  label: string;
  intro?: string;
  children: ReactNode;
}

// stays in view beside its content on wide screens, so the reader always knows which section they are in
export default function SectionHeading({ id, index, label, intro, children }: SectionHeadingProps) {
  return (
    <Reveal className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
      <span className="label">
        {index} · {label}
      </span>
      <h2 id={`${id}-heading`} className="text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.03em] text-balance">
        {children}
      </h2>
      {intro && <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}
