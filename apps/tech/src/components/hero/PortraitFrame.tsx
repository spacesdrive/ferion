import { useRef } from 'react';
import useCollabComments from '@/hooks/useCollabComments';
import useDriftingCursor, { type CursorGoal } from '@/hooks/useDriftingCursor';
import useSpringResize, { type Handle } from '@/hooks/useSpringResize';
import CollabCursor from './CollabCursor';

// where each handle sits on the frame and which way it resizes
const HANDLE_PLACES: Record<Handle, string> = {
  nw: '-left-[7px] -top-[7px] cursor-nwse-resize',
  n: 'left-[calc(50%-6px)] -top-[7px] cursor-ns-resize',
  ne: '-right-[7px] -top-[7px] cursor-nesw-resize',
  e: '-right-[7px] top-[calc(50%-6px)] cursor-ew-resize',
  se: '-right-[7px] -bottom-[7px] cursor-nwse-resize',
  s: 'left-[calc(50%-6px)] -bottom-[7px] cursor-ns-resize',
  sw: '-left-[7px] -bottom-[7px] cursor-nesw-resize',
  w: '-left-[7px] top-[calc(50%-6px)] cursor-ew-resize',
};
const HANDLES = Object.keys(HANDLE_PLACES) as Handle[];

// the teammate wanders over the whole picture
const wander: CursorGoal = (seconds, area) => ({
  x: area.offsetWidth * (0.5 + 0.55 * Math.sin(seconds * 0.55 + 2)),
  y: area.offsetHeight * (0.5 + 0.48 * Math.sin(seconds * 0.41)),
});

export interface PortraitFrameProps {
  src: string;
  alt: string;
  fileName: string;
  collaborator: string;
  comments: string[];
}

// the portrait as a selected layer in a design file: drag any handle to resize it, and it springs back
export default function PortraitFrame({ src, alt, fileName, collaborator, comments }: PortraitFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const goalRef = useRef<CursorGoal>(wander);

  const { startResize, isDragging, isTouched } = useSpringResize(frameRef, layerRef, sizeRef);
  const cursor = useDriftingCursor(frameRef, cursorRef, goalRef, 0.05);
  const notes = useCollabComments(frameRef, cursor, comments);

  return (
    <div ref={frameRef} className="relative aspect-[4/5] w-full" data-dragging={isDragging}>
      <div ref={layerRef} className="absolute top-0 left-0 size-full border-[1.5px] border-foreground">
        <div className="absolute inset-0 overflow-hidden bg-marker">
          <img
            src={src}
            alt={alt}
            width="900"
            height="717"
            draggable={false}
            fetchPriority="high"
            className="size-full object-cover object-[52%_30%] select-none"
          />
        </div>

        <span className="absolute bottom-[calc(100%+8px)] -left-px text-xs font-medium whitespace-nowrap">
          <span className="mr-1.5 text-muted-foreground">#</span>
          {fileName}
        </span>

        <span
          ref={sizeRef}
          aria-hidden="true"
          className="absolute top-[calc(100%+12px)] left-1/2 z-[2] -translate-x-1/2 rounded-[5px] bg-lime px-2 py-[3px] text-xs font-semibold whitespace-nowrap text-[#0a0a0a] tabular-nums"
        />

        {HANDLES.map(handle => (
          <i
            key={handle}
            aria-hidden="true"
            className={`frame-handle ${HANDLE_PLACES[handle]}`}
            onPointerDown={event => startResize(event, handle)}
          />
        ))}
      </div>

      <p
        className={`absolute top-[calc(100%+14px)] right-0 text-xs font-medium whitespace-nowrap text-muted-foreground transition-opacity duration-400 max-sm:top-[calc(100%+46px)] max-sm:right-auto max-sm:left-1/2 max-sm:-translate-x-1/2 ${isTouched ? 'opacity-0' : ''}`}
      >
        Drag a handle to resize me
      </p>

      <CollabCursor ref={cursorRef} name={collaborator} tone="ink" />

      {notes.map(note => (
        <div
          key={note.id}
          aria-hidden="true"
          className="collab-comment"
          data-on={note.isOn}
          style={{ translate: `${note.x.toFixed(0)}px ${note.y.toFixed(0)}px` }}
        >
          <b>{collaborator}</b>
          {note.text}
        </div>
      ))}
    </div>
  );
}
