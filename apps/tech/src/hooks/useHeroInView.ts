import { useEffect, useState } from 'react';

// true while most of the hero is on screen; the hero has its own way to start a chat, so the corner button can wait
export default function useHeroInView(): boolean {
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView((entry?.intersectionRatio ?? 0) > 0.3), {
      threshold: [0, 0.3, 0.6, 1],
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return isInView;
}
