import cn from '@ferion/ui/lib/cn.ts';
import type { ReactNode } from 'react';
import Container from './Container';

export interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
}

// a hairline on top, the heading in a narrow left column and the content beside it on wide screens
export default function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-rule">
      <Container className={cn('grid gap-10 py-20 sm:py-24 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16', className)}>
        {children}
      </Container>
    </section>
  );
}
