import { useEffect, useRef, type RefObject } from 'react';

// above this width the cards zig-zag and the links curve; below it they stack and the links run straight down
const WIDE = 1024;

interface Link {
  path: SVGPathElement | null;
  start: SVGCircleElement | null;
  arrow: SVGPathElement | null;
  dot: SVGCircleElement | null;
  tag: SVGTextElement | null;
}

export interface FlowLinesProps {
  areaRef: RefObject<HTMLElement | null>;
  cardsRef: RefObject<(HTMLElement | null)[]>;
  // one short tag per line, where it leads
  labels: string[];
}

interface Route {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  shape: string;
  // true when the line leaves from a card's side, false when it leaves from its bottom
  isSide: boolean;
}

// where a link runs from one card to the next, in the flow area's own coordinates
function routeLink(from: DOMRect, to: DOMRect, box: DOMRect, isWide: boolean): Route {
  const endX = to.left + to.width / 2 - box.left;
  const endY = to.top - box.top - 9;
  // the side route only shows when the next card's middle lies past this card's edge; otherwise it hides behind the card
  const center = to.left + to.width / 2;
  const isClear = center > from.right || center < from.left;
  if (isWide && isClear) {
    // side by side: leave from the side that faces the next card, then bend down into its top
    const startX = (from.left < to.left ? from.right : from.left) - box.left;
    const startY = from.top + from.height / 2 - box.top;
    const shape = `M${startX},${startY} C${endX},${startY} ${endX},${startY} ${endX},${endY}`;
    return { startX, startY, endX, endY, shape, isSide: true };
  }
  // stacked or overlapping: leave from the bottom and curve through the gap into the next card's top
  const startX = from.left + from.width / 2 - box.left;
  const startY = from.bottom - box.top;
  const middle = (startY + endY) / 2;
  const shape = isWide
    ? `M${startX},${startY} C${startX},${middle} ${endX},${middle} ${endX},${endY}`
    : `M${startX},${startY} L${endX},${endY}`;
  return { startX, startY, endX, endY, shape, isSide: false };
}

// prototype links between the cards: each one draws itself as it scrolls into view, a lime dot riding its tip
export default function FlowLines({ areaRef, cardsRef, labels }: FlowLinesProps) {
  const count = Math.max(0, cardsRef.current.length - 1);
  const links = useRef<Link[]>([]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const isStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = false;
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (!isVisible) return;
      const box = area.getBoundingClientRect();
      const isWide = window.innerWidth >= WIDE;
      const cards = cardsRef.current;

      links.current.forEach((link, index) => {
        const from = cards[index]?.getBoundingClientRect();
        const to = cards[index + 1]?.getBoundingClientRect();
        if (!from || !to || !link.path) return;

        const { startX, startY, endX, endY, shape, isSide } = routeLink(from, to, box, isWide);
        link.path.setAttribute('d', shape);

        // how far the line has drawn: from nothing as its start reaches 72% down the screen, to whole
        const length = link.path.getTotalLength() || 1;
        const top = box.top + Math.min(startY, endY);
        const span = Math.abs(endY - startY);
        const progress = isStill ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.72 - top) / (span + 120)));
        link.path.style.strokeDasharray = `${length}`;
        link.path.style.strokeDashoffset = (length * (1 - progress)).toFixed(1);

        const tip = link.path.getPointAtLength(length * progress);
        link.dot?.setAttribute('cx', tip.x.toFixed(1));
        link.dot?.setAttribute('cy', tip.y.toFixed(1));
        if (link.dot) link.dot.style.opacity = progress > 0.01 && progress < 0.99 ? '1' : '0';

        link.start?.setAttribute('cx', `${startX}`);
        link.start?.setAttribute('cy', `${startY}`);
        link.arrow?.setAttribute('d', `M${endX - 6},${endY - 2} L${endX},${endY + 7} L${endX + 6},${endY - 2}Z`);
        if (link.arrow) link.arrow.style.opacity = progress >= 0.99 ? '1' : '0';

        if (link.tag) {
          const tagWidth = link.tag.getComputedTextLength();
          // the tag sits beside the start, on the side the line does not bend towards
          const isBeforeStart = isWide && (endX > startX) !== isSide;
          const tagX = isBeforeStart ? startX - 14 - tagWidth : startX + (isWide ? 14 : 12);
          link.tag.setAttribute('x', `${tagX}`);
          link.tag.setAttribute('y', `${isWide && isSide ? startY - 10 : startY + 22}`);
        }
      });
      frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      if (isVisible && !frame) frame = requestAnimationFrame(draw);
    });
    observer.observe(area);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [areaRef, cardsRef, count]);

  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      {Array.from({ length: count }, (_, index) => {
        links.current[index] ??= { path: null, start: null, arrow: null, dot: null, tag: null };
        const link = links.current[index];
        return (
          <g key={index}>
            <path ref={node => void (link.path = node)} className="flow-line" />
            <circle ref={node => void (link.start = node)} r="5" className="flow-start" />
            <path ref={node => void (link.arrow = node)} className="flow-arrow" style={{ opacity: 0 }} />
            <circle ref={node => void (link.dot = node)} r="5.5" className="flow-dot" style={{ opacity: 0 }} />
            <text ref={node => void (link.tag = node)} className="flow-tag">
              {labels[index]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
