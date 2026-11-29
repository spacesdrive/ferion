import { useEffect, useRef, type RefObject } from 'react';

export interface Point {
  x: number;
  y: number;
}

// where the cursor wants to be at a moment in time, in pixels from the area's top left corner
export type CursorGoal = (seconds: number, area: HTMLElement) => Point;

// how close the real pointer can get before the cursor steps aside, in pixels
const PERSONAL_SPACE = 120;

// a teammate's cursor: it eases toward its goal and steps out of the way of the visitor's pointer
export default function useDriftingCursor(
  areaRef: RefObject<HTMLElement | null>,
  cursorRef: RefObject<HTMLElement | null>,
  goalRef: RefObject<CursorGoal>,
  ease: number,
): RefObject<Point> {
  const position = useRef<Point>({ x: 0, y: 0 });

  useEffect(() => {
    const area = areaRef.current;
    const cursor = cursorRef.current;
    if (!area || !cursor) return;

    // with reduced motion the clock stops, so the cursor settles in one place
    const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer: Point = { x: -9999, y: -9999 };
    const startedAt = performance.now();
    let isPlaced = false;
    let isVisible = false;
    let frame = 0;

    const step = (now: number) => {
      frame = 0;
      if (!isVisible) return;

      const goal = goalRef.current((isStill ? 0 : now - startedAt) / 1000, area);
      const dx = goal.x - pointer.x;
      const dy = goal.y - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      if (distance < PERSONAL_SPACE) {
        goal.x += (dx / distance) * (PERSONAL_SPACE - distance) * 1.3;
        goal.y += (dy / distance) * (PERSONAL_SPACE - distance) * 1.3;
      }

      if (!isPlaced) {
        position.current = { ...goal };
        isPlaced = true;
      }
      position.current.x += (goal.x - position.current.x) * ease;
      position.current.y += (goal.y - position.current.y) * ease;
      cursor.style.transform = `translate3d(${position.current.x.toFixed(1)}px, ${position.current.y.toFixed(1)}px, 0)`;
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      if (isVisible && !frame) frame = requestAnimationFrame(step);
    });
    observer.observe(area);

    const handlePointerMove = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [areaRef, cursorRef, goalRef, ease]);

  return position;
}
