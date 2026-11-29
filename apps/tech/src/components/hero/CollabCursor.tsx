import type { Ref } from 'react';

const ARROW = 'M2 1.5v18l5-4.7 3.4 7.4 3.2-1.4-3.4-7.2 6.8-.2z';

export interface CollabCursorProps {
  name: string;
  tone: 'lime' | 'ink';
  ref?: Ref<HTMLSpanElement>;
}

// decoration only: screen readers skip it
export default function CollabCursor({ name, tone, ref }: CollabCursorProps) {
  return (
    <span ref={ref} className="collab-cursor" data-tone={tone} aria-hidden="true">
      <svg viewBox="0 0 20 24">
        <path d={ARROW} fill="#0a0a0a" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <b>{name}</b>
    </span>
  );
}
