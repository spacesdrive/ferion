import { BadgeCheck } from 'lucide-react';

// a white pill with a green check badge, saying new work is welcome
export default function AvailabilityPill() {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-lg bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-[0_6px_24px_rgb(0_0_0/0.08)]">
      <BadgeCheck aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0 fill-pop-green text-ink" />
      Available for new projects
    </span>
  );
}
