import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';

export type Handle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

interface Box {
  width: number;
  height: number;
  // how far the top left corner has moved, for handles on the left and top
  offsetX: number;
  offsetY: number;
}

const MIN_WIDTH = 140;
const MIN_HEIGHT = 170;
// a loose spring, so the frame wobbles back into place after a drag
const STIFFNESS = 170;
const DAMPING = 11;

// a handle on the right or bottom grows the box; one on the left or top grows it and moves the corner to match
function resizedBox(handle: Handle, from: Box, moveX: number, moveY: number): Box {
  const box = { ...from };
  if (handle.includes('e')) box.width = Math.max(MIN_WIDTH, from.width + moveX);
  if (handle.includes('w')) {
    box.width = Math.max(MIN_WIDTH, from.width - moveX);
    box.offsetX = from.offsetX + from.width - box.width;
  }
  if (handle.includes('s')) box.height = Math.max(MIN_HEIGHT, from.height + moveY);
  if (handle.includes('n')) {
    box.height = Math.max(MIN_HEIGHT, from.height - moveY);
    box.offsetY = from.offsetY + from.height - box.height;
  }
  return box;
}

// one tick of the spring pulling every side of the box back to rest; velocity is updated in place
function springStep(box: Box, rest: Box, velocity: number[], seconds: number) {
  const values = [box.width, box.height, box.offsetX, box.offsetY];
  const targets = [rest.width, rest.height, 0, 0];
  let isMoving = false;
  const moved = values.map((value, index) => {
    const goal = targets[index] ?? 0;
    const speed = (velocity[index] ?? 0) + (-STIFFNESS * (value - goal) - DAMPING * (velocity[index] ?? 0)) * seconds;
    velocity[index] = speed;
    const position = value + speed * seconds;
    if (Math.abs(position - goal) > 0.3 || Math.abs(speed) > 2) isMoving = true;
    return position;
  });
  const [width = 0, height = 0, offsetX = 0, offsetY = 0] = moved;
  return { next: { width, height, offsetX, offsetY }, isMoving };
}

const sizeText = (width: number, height: number) => `${Math.round(width)} × ${Math.round(height)}`;

// the label under the frame shows the size it has in the layout
function showSize(label: HTMLElement | null, frame: HTMLElement | null) {
  if (label && frame) label.textContent = sizeText(frame.offsetWidth, frame.offsetHeight);
}

// draws the layer at a dragged size, or hands it back to the layout when box is null
function paintLayer(layer: HTMLElement | null, label: HTMLElement | null, box: Box | null) {
  if (!layer) return;
  if (!box) {
    Object.assign(layer.style, { width: '', height: '', translate: '' });
    return;
  }
  Object.assign(layer.style, { width: `${box.width}px`, height: `${box.height}px`, translate: `${box.offsetX}px ${box.offsetY}px` });
  if (label) label.textContent = sizeText(box.width, box.height);
}

// listens to one drag on the grabbed handle until the pointer lifts
function followPointer(target: HTMLElement, onMove: (event: PointerEvent) => void, onEnd: () => void) {
  const handleUp = () => {
    target.removeEventListener('pointermove', onMove);
    target.removeEventListener('pointerup', handleUp);
    target.removeEventListener('pointercancel', handleUp);
    onEnd();
  };
  target.addEventListener('pointermove', onMove);
  target.addEventListener('pointerup', handleUp);
  target.addEventListener('pointercancel', handleUp);
}

// ticks the spring each frame until the box is back at rest; the frame id lives in spring so a new drag can stop it
function runSpring(box: RefObject<Box>, spring: RefObject<number>, rest: Box, paint: () => void, onRest: () => void) {
  const velocity = [0, 0, 0, 0];
  let last = performance.now();
  const step = (now: number) => {
    const seconds = Math.min(1 / 30, (now - last) / 1000);
    last = now;
    const { next, isMoving } = springStep(box.current, rest, velocity, seconds);
    box.current = next;
    if (!isMoving) return onRest();
    paint();
    spring.current = requestAnimationFrame(step);
  };
  spring.current = requestAnimationFrame(step);
}

// drag a handle to resize the layer; let go and it springs back to its layout size, with a live size label
export default function useSpringResize(
  frameRef: RefObject<HTMLElement | null>,
  layerRef: RefObject<HTMLElement | null>,
  sizeRef: RefObject<HTMLElement | null>,
) {
  const box = useRef<Box>({ width: 0, height: 0, offsetX: 0, offsetY: 0 });
  const spring = useRef(0);
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isTouched, setIsTouched] = useState(false);

  const paint = () => paintLayer(layerRef.current, sizeRef.current, box.current);

  // hand the size back to the layout once the spring has settled
  const release = () => {
    spring.current = 0;
    paintLayer(layerRef.current, sizeRef.current, null);
    showSize(sizeRef.current, frameRef.current);
  };

  // the size label follows the layout whenever nobody is dragging
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const update = () => {
      if (!isDraggingRef.current && !spring.current) showSize(sizeRef.current, frame);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(spring.current);
    };
  }, [frameRef, sizeRef]);

  const startResize = (event: ReactPointerEvent<HTMLElement>, handle: Handle) => {
    const frame = frameRef.current;
    if (!frame) return;
    event.preventDefault();
    const target = event.currentTarget;
    target.setPointerCapture(event.pointerId);

    const rest: Box = { width: frame.offsetWidth, height: frame.offsetHeight, offsetX: 0, offsetY: 0 };
    // grabbing mid-spring continues from where the frame is now
    if (!spring.current) box.current = { ...rest };
    cancelAnimationFrame(spring.current);
    spring.current = 0;
    isDraggingRef.current = true;
    setIsDragging(true);
    setIsTouched(true);

    const from = { ...box.current };
    const startX = event.clientX;
    const startY = event.clientY;
    const handleMove = (move: PointerEvent) => {
      box.current = resizedBox(handle, from, move.clientX - startX, move.clientY - startY);
      paint();
    };

    followPointer(target, handleMove, () => {
      isDraggingRef.current = false;
      setIsDragging(false);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) release();
      else runSpring(box, spring, rest, paint, release);
    });
  };

  return { startResize, isDragging, isTouched };
}
