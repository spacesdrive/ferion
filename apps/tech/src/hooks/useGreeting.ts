import { useEffect, useState } from 'react';
import { streamDuration } from '@/components/dm/StreamText';

// a short pause with the "writing" line before each message, like a person composing it
const WRITING_MS = 650;

// plays the greeting one line at a time; with reduced motion it is all there at once
export default function useGreeting(lines: string[]) {
  const isStill = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [shown, setShown] = useState(isStill ? lines.length : 0);
  const [isWriting, setIsWriting] = useState(!isStill);

  useEffect(() => {
    if (isStill) return;
    const timers: number[] = [];
    let at = 0;
    lines.forEach((line, index) => {
      at += WRITING_MS;
      timers.push(
        window.setTimeout(() => {
          setShown(index + 1);
          setIsWriting(false);
        }, at),
      );
      at += streamDuration(line);
      if (index < lines.length - 1) timers.push(window.setTimeout(() => setIsWriting(true), at));
    });
    return () => timers.forEach(clearTimeout);
  }, [lines, isStill]);

  const isDone = shown === lines.length && !isWriting;
  // the quick replies wait until the last word has landed
  const [isSettled, setIsSettled] = useState(isStill);
  useEffect(() => {
    if (!isDone || isStill) return;
    const timer = window.setTimeout(() => setIsSettled(true), streamDuration(lines[lines.length - 1] ?? ''));
    return () => clearTimeout(timer);
  }, [isDone, isStill, lines]);

  return { shown: lines.slice(0, shown), isWriting, isSettled };
}
