import cn from '@ferion/ui/lib/cn.ts';
import { BookOpen } from 'lucide-react';

export interface TagPillProps {
  label: string;
  className?: string;
}

// a small pill with a book icon, like the category tags on a blog card
export default function TagPill({ label, className }: TagPillProps) {
  return (
    <span className={cn('inline-flex items-center gap-2 rounded-md bg-mist px-3.5 py-1.5 text-sm text-ink', className)}>
      <BookOpen aria-hidden="true" className="size-4 shrink-0 text-sky" />
      {label}
    </span>
  );
}
