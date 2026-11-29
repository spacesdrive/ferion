import cn from '@ferion/ui/lib/cn.ts';
import type { NavLink } from './navLinks';

export interface NavListProps {
  links: NavLink[];
  active: string | undefined;
  isStacked?: boolean;
  onNavigate?: () => void;
}

// the section links, in a row on wide screens and stacked in the small-screen menu
export default function NavList({ links, active, isStacked = false, onNavigate }: NavListProps) {
  return (
    <ul className={cn('flex', isStacked ? 'flex-col py-2' : 'items-center gap-1')}>
      {links.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={active === id ? 'true' : undefined}
            className={cn(
              'block rounded-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-foreground',
              isStacked ? 'py-3 text-base' : 'px-3 py-2 text-sm',
            )}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
