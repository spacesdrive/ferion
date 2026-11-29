import cn from '@ferion/ui/lib/cn.ts';
import type { ReactNode } from 'react';
import Container from './Container';

export interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

// a hairline on top, the heading above the content, or in a narrow left column beside it on wide screens
export default function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-rule">
      <Container
        className={cn(
          'grid gap-10 py-20 sm:py-28 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-20 2xl:grid-cols-[19rem_minmax(0,1fr)] 2xl:gap-24',
          className,
        )}
      >
        {children}
      </Container>
    </section>
  );
}
