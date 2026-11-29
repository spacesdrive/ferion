import { useEffect, useRef, useState } from 'react';

const REST_WEIGHT = 200;
const PEAK_WEIGHT = 900;
// how far the pointer's pull spreads, as a share of the screen width
const REACH = 0.18;
const HOT = '#d6ff3f';
// the name fills this much of the width at rest, leaving room for letters that swell
const FILL = 0.9;

export interface FooterWordmarkProps {
  text: string;
}

// my full name set as wide as the footer; letters near the pointer grow heavy and turn lime
export default function FooterWordmark({ text }: FooterWordmarkProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLParagraphElement>(null);
  const [fontSize, setFontSize] = useState(0);

  // size the name to the footer: measure it once at 100px, then scale to the width
  useEffect(() => {
    const box = boxRef.current;
    const line = lineRef.current;
    if (!box || !line) return;
    const fit = () => {
      const current = line.style.fontSize;
      line.style.fontSize = '100px';
      const widthAt100 = line.scrollWidth;
      line.style.fontSize = current;
      if (widthAt100) setFontSize((box.clientWidth * FILL * 100) / widthAt100);
    };
    fit();
    document.fonts?.ready.then(fit);
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [text]);

  useEffect(() => {
    const line = lineRef.current;
    if (!line || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = Array.from(line.querySelectorAll<HTMLSpanElement>('span'));
    // a mouse pulls the letters; on touch screens a slow wave runs through them instead
    const hasPointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const weights = letters.map(() => REST_WEIGHT);
    let centres: number[] = [];
    let pointerX = -9999;
    let pointerY = -9999;
    let frame = 0;
    let isVisible = false;

    const measure = () => {
      centres = letters.map(letter => {
        const box = letter.getBoundingClientRect();
        return box.left + box.width / 2;
      });
    };

    const step = (now: number) => {
      frame = 0;
      if (!isVisible) return;
      // letters move as their neighbours change weight, so read where they are now
      if (hasPointer) measure();
      const box = line.getBoundingClientRect();
      const isNear = pointerY > box.top - 200 && pointerY < box.bottom + 200;
      const reach = window.innerWidth * REACH;
      letters.forEach((letter, index) => {
        const pull = hasPointer
          ? isNear
            ? Math.max(0, 1 - Math.abs(pointerX - (centres[index] ?? -9999)) / reach)
            : 0
          : Math.max(0, Math.sin(now / 700 - index * 0.5)) ** 3;
        const target = REST_WEIGHT + (PEAK_WEIGHT - REST_WEIGHT) * pull;
        const previous = weights[index] ?? REST_WEIGHT;
        const weight = previous + (target - previous) * 0.12;
        weights[index] = weight;
        letter.style.fontWeight = `${Math.round(weight)}`;
        letter.style.color = weight > REST_WEIGHT + (PEAK_WEIGHT - REST_WEIGHT) * 0.63 ? HOT : '';
      });
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      if (isVisible && !frame) frame = requestAnimationFrame(step);
    });
    observer.observe(line);

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      letters.forEach(letter => {
        letter.style.fontWeight = '';
        letter.style.color = '';
      });
    };
  }, [text]);

  return (
    <div ref={boxRef} className="w-full overflow-hidden pt-6" aria-hidden="true">
      <p
        ref={lineRef}
        className="mx-auto flex w-fit justify-center pb-[0.2em] leading-[1.02] tracking-[-0.05em] whitespace-nowrap text-[#2a2a2a] select-none"
        style={{ fontSize: fontSize || undefined, fontWeight: REST_WEIGHT }}
      >
        {Array.from(text).map((letter, index) => (
          <span key={index} className="inline-block transition-colors duration-400">
            {letter === ' ' ? ' ' : letter}
          </span>
        ))}
      </p>
    </div>
  );
}
