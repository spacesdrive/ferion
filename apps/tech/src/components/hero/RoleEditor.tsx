import { useEffect, useRef, useState } from 'react';
import useDriftingCursor, { type CursorGoal } from '@/hooks/useDriftingCursor';
import CollabCursor from './CollabCursor';

type Phase = 'idle' | 'selected' | 'typing';

// timings of one edit: wait, select the word, clear it, type the next one letter by letter, then hold
const FIRST_EDIT_MS = 2600;
const SELECTED_MS = 750;
const CLEARED_MS = 260;
const TYPED_MS = 500;
const HOLD_MS = 3000;
const keystrokeMs = () => 40 + Math.random() * 60;

const article = (word: string) => (/^[aeiou]/i.test(word) ? 'an' : 'a');

export interface RoleEditorProps {
  roles: string[];
  collaborator: string;
}

// "a Backend Developer", rewritten every few seconds by a teammate's cursor, like a live edit in a shared file
export default function RoleEditor({ roles, collaborator }: RoleEditorProps) {
  const [text, setText] = useState(roles[0] ?? '');
  const [role, setRole] = useState(roles[0] ?? '');
  const [phase, setPhase] = useState<Phase>('idle');

  const areaRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // idle, the cursor drifts below the line; while editing it sits at the end of the word
  const goalRef = useRef<CursorGoal>((seconds, area) => {
    const lineHeight = area.offsetHeight;
    const word = wordRef.current;
    if (phaseRef.current === 'idle' || !word) {
      return {
        x: area.offsetWidth * 0.18 + 40 * Math.sin(seconds * 0.5),
        y: lineHeight * 1.45 + 16 * Math.sin(seconds * 0.8 + 1),
      };
    }
    return { x: word.offsetLeft + word.offsetWidth + lineHeight * 0.12, y: lineHeight * 0.55 };
  });
  useDriftingCursor(areaRef, cursorRef, goalRef, 0.06);

  useEffect(() => {
    if (roles.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timers: number[] = [];
    const later = (run: () => void, ms: number) => timers.push(window.setTimeout(run, ms));
    let index = 0;

    const type = (word: string, length: number) => {
      setText(word.slice(0, length));
      if (length < word.length) later(() => type(word, length + 1), keystrokeMs());
      else later(() => (setPhase('idle'), later(edit, HOLD_MS)), TYPED_MS);
    };

    const edit = () => {
      setPhase('selected');
      later(() => {
        index = (index + 1) % roles.length;
        const next = roles[index] ?? '';
        setPhase('typing');
        setText('');
        setRole(next);
        later(() => type(next, 1), CLEARED_MS);
      }, SELECTED_MS);
    };

    later(edit, FIRST_EDIT_MS);
    return () => timers.forEach(clearTimeout);
  }, [roles]);

  return (
    <span ref={areaRef} className="relative inline-block whitespace-nowrap">
      {article(role)}{' '}
      <span ref={wordRef} className="role-text" data-selected={phase === 'selected'}>
        {text}
      </span>
      <i className="role-caret" data-on={phase !== 'idle'} />
      <CollabCursor ref={cursorRef} name={collaborator} tone="lime" />
    </span>
  );
}
