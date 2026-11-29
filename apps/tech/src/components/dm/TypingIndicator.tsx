import { PenLine } from 'lucide-react';

export interface TypingIndicatorProps {
  muted: string;
}

// the status line AI apps show while a reply is on its way: a still icon and a shimmering label
export default function TypingIndicator({ muted }: TypingIndicatorProps) {
  return (
    <li role="status" className="flex items-center gap-2 py-1.5 text-[13px] font-medium" style={{ color: muted }}>
      <PenLine className="size-3.5 shrink-0" aria-hidden="true" />
      <span className="shimmer-text">Ujjwal is writing</span>
    </li>
  );
}
