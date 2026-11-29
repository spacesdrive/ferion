import useTheme from '@ferion/ui/lib/useTheme.ts';
import SunMoonIcon from '@ferion/ui/theme/SunMoonIcon.tsx';
import type { MouseEvent } from 'react';

const THEME_COLORS = { light: '#f6f5f1', dark: '#0f0e0d' };

// the circle grows from the pointer, or from the button's centre when the key was pressed instead
function originOf(event: MouseEvent<HTMLButtonElement>) {
  if (event.clientX || event.clientY) return { x: event.clientX, y: event.clientY };
  const box = event.currentTarget.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme(THEME_COLORS);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={event => toggleTheme(originOf(event))}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid size-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
    >
      <SunMoonIcon isDark={isDark} className="size-[18px]" />
    </button>
  );
}
