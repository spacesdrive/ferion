import cn from '@ferion/ui/lib/cn.ts';
import type { ReactNode } from 'react';

export interface ContainerProps {
  className?: string;
  children: ReactNode;
}

// the side margin grows with the screen, so the page fills the width from a phone to an ultrawide
export default function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-[2400px] px-[clamp(1.25rem,5vw,7.5rem)]', className)}>{children}</div>
  );
}
