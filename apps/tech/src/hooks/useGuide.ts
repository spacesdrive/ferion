import { useEffect, useRef } from 'react';

// marks an element for the guide lines in index.css and draws them once most of it is on screen
export default function useGuide<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.dataset.guide = '';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        requestAnimationFrame(() => (element.dataset.guide = 'in'));
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
