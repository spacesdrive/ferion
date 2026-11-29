import { useEffect, useState, type RefObject } from 'react';
import type { Point } from './useDriftingCursor';

export interface CollabComment {
  id: number;
  text: string;
  x: number;
  y: number;
  isOn: boolean;
}

const EVERY_MS = 5200;
const SHOWN_MS = 2800;
// a comment is about this wide, so it never runs off the right edge of the screen
const COMMENT_ROOM = 226;

// every few seconds a teammate leaves a short comment beside their cursor, which pops in and fades away
export default function useCollabComments(
  areaRef: RefObject<HTMLElement | null>,
  cursor: RefObject<Point>,
  comments: string[],
): CollabComment[] {
  const [notes, setNotes] = useState<CollabComment[]>([]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area || comments.length === 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timers: number[] = [];
    const setOn = (id: number, isOn: boolean) =>
      setNotes(current => current.map(note => (note.id === id ? { ...note, isOn } : note)));
    let count = 0;

    const interval = window.setInterval(() => {
      const box = area.getBoundingClientRect();
      if (document.hidden || box.bottom < 0 || box.top > window.innerHeight) return;

      const id = count++;
      const note: CollabComment = {
        id,
        text: comments[id % comments.length] ?? '',
        x: Math.min(cursor.current.x + 22, window.innerWidth - box.left - COMMENT_ROOM),
        y: cursor.current.y - 58,
        isOn: false,
      };
      setNotes(current => [...current, note]);
      // two frames, so the comment is on the page before its pop-in transition starts
      requestAnimationFrame(() => requestAnimationFrame(() => setOn(id, true)));
      timers.push(
        window.setTimeout(() => setOn(id, false), SHOWN_MS),
        window.setTimeout(() => setNotes(current => current.filter(item => item.id !== id)), SHOWN_MS + 500),
      );
    }, EVERY_MS);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, [areaRef, cursor, comments]);

  return notes;
}
