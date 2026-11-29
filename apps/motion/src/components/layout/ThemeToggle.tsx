import useTheme from '@ferion/ui/lib/useTheme.ts';
import SunMoonIcon from '@ferion/ui/theme/SunMoonIcon.tsx';
import type { MouseEvent } from 'react';
import themeColors from '@/lib/themeColors';

// the circle grows from the pointer, or from the button's centre when the key was pressed instead
function originOf(event: MouseEvent<HTMLButtonElement>) {
  if (event.clientX || event.clientY) return { x: event.clientX, y: event.clientY };
  const box = event.currentTarget.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme(themeColors);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={event => toggleTheme(originOf(event))}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid size-10 shrink-0 place-items-center rounded-lg text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
    >
      <SunMoonIcon isDark={isDark} className="size-[18px]" />
    </button>
  );
}
