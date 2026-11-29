import useTheme from '@ferion/ui/lib/useTheme.ts';
import { Moon, Sun } from 'lucide-react';

const THEME_COLORS = { light: '#f6f5f1', dark: '#0f0e0d' };

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme(THEME_COLORS);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="grid size-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
    >
      {isDark ? (
        <Sun className="size-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="size-[18px]" aria-hidden="true" />
      )}
    </button>
  );
}
