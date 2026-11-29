import { PenLine } from 'lucide-react';
import { motion } from 'motion/react';
import type { CSSProperties } from 'react';
import profile from '@/data/profile';

export interface TypingIndicatorProps {
  // the incoming bubble's look, so the indicator sits in the same bubble the reply will use
  style: CSSProperties;
  muted: string;
}

// a pen that writes in small strokes while the greeting is on its way
export default function TypingIndicator({ style, muted }: TypingIndicatorProps) {
  return (
    <li className="flex" aria-label={`${profile.name} is typing`}>
      <span className="flex items-center gap-2 px-3.5 py-2 text-[13px]" style={{ ...style, color: muted }}>
        <motion.span
          className="grid"
          animate={{ x: [0, 3, -1, 2, 0], rotate: [0, -8, 4, -6, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PenLine className="size-3.5" aria-hidden="true" />
        </motion.span>
        typing
      </span>
    </li>
  );
}
