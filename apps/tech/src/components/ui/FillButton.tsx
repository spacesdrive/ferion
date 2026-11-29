import cn from '@ferion/ui/lib/cn.ts';
import { ArrowRight } from 'lucide-react';
import type { PointerEvent, ReactNode } from 'react';

export interface FillButtonProps {
  children: ReactNode;
  onClick?: () => void;
  // ink on light surfaces; lime on the dark footer
  tone?: 'ink' | 'lime';
  className?: string;
}

// spreads the lime fill from the exact spot the pointer came in, and shrinks it back to where it left
function placeFill(event: PointerEvent<HTMLElement>) {
  const button = event.currentTarget;
  const box = button.getBoundingClientRect();
  button.style.setProperty('--fx', `${event.clientX - box.left}px`);
  button.style.setProperty('--fy', `${event.clientY - box.top}px`);
  button.style.setProperty('--fd', `${Math.hypot(box.width, box.height) * 2.3}px`);
}

// the one strong action on a screen: ink, an arrow that nudges forward, and a lime fill on hover
export default function FillButton({ children, onClick, tone = 'ink', className }: FillButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      onPointerEnter={placeFill}
      onPointerLeave={placeFill}
      data-tone={tone}
      className={cn('fill-button group', className)}
    >
      {children}
      <span className="grid size-7 place-items-center rounded-[3px] bg-background/12 transition-colors duration-300 group-hover:bg-black/10">
        <ArrowRight
          className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
