import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

// `themeColors` sets the browser bar color for each theme; pass a constant so the toggle stays stable
export default function useTheme(themeColors: Record<Theme, string>) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => 'light' as const);

  const applyTheme = useCallback(
    (next: Theme) => {
      document.documentElement.classList.toggle('dark', next === 'dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[next]);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        // private mode can block storage; the toggle still applies for this visit
        console.warn('Could not save the theme choice:', error);
      }
    },
    [themeColors],
  );

  // `origin` is where the click happened: the new theme spreads out in a circle from there
  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const next: Theme = getSnapshot() === 'dark' ? 'light' : 'dark';
      const canAnimate =
        typeof document.startViewTransition === 'function' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!canAnimate) return applyTheme(next);

      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? 0;
      // far enough to reach the farthest corner of the screen
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      const transition = document.startViewTransition(() => applyTheme(next));
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
        );
      });
    },
    [applyTheme],
  );

  return { theme, toggleTheme };
}
