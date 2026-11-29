import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { BlogPost } from '@/types/blog';
import drawerLayout, { RAISED_TOP } from './drawerLayout';
import PostFolder, { type FolderTone } from './PostFolder';

// the site's own colours: cobalt, lime, bone, ink, sand and a pale blue
const COBALT: FolderTone = { background: '#2f54eb', text: '#ffffff', chip: 'rgb(255 255 255 / 0.18)' };
const TONES: FolderTone[] = [
  COBALT,
  { background: '#d6ff3f', text: '#141413', chip: 'rgb(20 20 19 / 0.1)' },
  { background: '#e9e2d0', text: '#141413', chip: '#fbfaf7' },
  { background: '#2a2926', text: '#edebe5', chip: 'rgb(237 235 229 / 0.14)' },
  { background: '#d9d4c7', text: '#141413', chip: '#f6f5f1' },
  { background: '#c9d3f5', text: '#141413', chip: '#ffffff' },
];

const AUTOPLAY_MS = 7000;
// how far a folder rises when its tab is under the pointer
const PEEK = 12;

export interface PostDrawerProps {
  posts: BlogPost[];
}

// the posts as folders in a file drawer: one is lifted out to read, the rest show their tabs
export default function PostDrawer({ posts }: PostDrawerProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(areaRef, { amount: 0.3 });
  const hasEntered = useInView(areaRef, { amount: 0.3, once: true });
  const isStill = useReducedMotion();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [raised, setRaised] = useState(0);
  const [peeking, setPeeking] = useState(-1);
  const [isHovered, setIsHovered] = useState(false);
  const [hasPicked, setHasPicked] = useState(false);
  const [isIntroDone, setIsIntroDone] = useState(false);

  const count = posts.length;
  const columns = size.width < 480 ? Math.min(2, count) : Math.min(3, count);
  const layout = drawerLayout(size.height || 600, count);

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const update = () => setSize({ width: area.clientWidth, height: area.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  // after the folders have dropped in, later moves skip the stagger
  useEffect(() => {
    if (!hasEntered) return;
    const timer = window.setTimeout(() => setIsIntroDone(true), (count * 0.07 + 1.1) * 1000);
    return () => clearTimeout(timer);
  }, [hasEntered, count]);

  // cycle on its own until the visitor picks a folder
  const isPlaying = isInView && !isStill && !isHovered && !hasPicked && isIntroDone && count > 1;
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => setRaised(current => (current + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [isPlaying, raised, count]);

  const pick = (index: number) => {
    setHasPicked(true);
    setRaised(((index % count) + count) % count);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      pick(raised + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      pick(raised - 1);
    }
  };

  const topOf = (index: number) => {
    if (!hasEntered) return (size.height || 600) + 40;
    if (index === raised) return RAISED_TOP;
    return layout.restingTop(index) - (index === peeking ? PEEK : 0);
  };

  return (
    <div
      ref={areaRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Blog posts. Use the arrow keys to switch posts."
      onKeyDown={handleKeyDown}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => {
        setIsHovered(false);
        setPeeking(-1);
      }}
      className="relative isolate mx-auto h-[600px] w-full max-w-[46rem] overflow-hidden outline-offset-4 sm:h-[620px]"
    >
      {/* the dark inside of the drawer, behind the folders */}
      <div
        aria-hidden="true"
        className="absolute left-[1%] w-[98%] rounded-t-[4px]"
        style={{
          top: layout.wellTop,
          bottom: layout.frontHeight - 24,
          background: 'linear-gradient(180deg, color-mix(in oklab, var(--drawer) 70%, white) 0%, var(--drawer) 45%)',
          boxShadow: 'inset 0 16px 22px -8px rgb(0 0 0 / 0.5)',
        }}
      />

      {posts.map((post, index) => (
        <PostFolder
          key={post.slug}
          post={post}
          index={index}
          tone={TONES[index % TONES.length] ?? COBALT}
          column={index % columns}
          columns={columns}
          top={topOf(index)}
          height={layout.cardHeight}
          isRaised={index === raised}
          isIntroDone={isIntroDone}
          onRaise={() => pick(index)}
          onPeek={isPeeking => setPeeking(isPeeking && index !== raised ? index : -1)}
        />
      ))}

      {/* the side walls, so the folders sit inside the drawer rather than on top of it */}
      {[0, 1].map(side => (
        <div
          key={side}
          aria-hidden="true"
          className="absolute z-[70] w-[2.6%]"
          style={{
            left: side === 0 ? '1%' : undefined,
            right: side === 1 ? '1%' : undefined,
            top: layout.wellTop,
            bottom: layout.frontHeight - 6,
            background: `linear-gradient(${side === 0 ? 90 : 270}deg, color-mix(in oklab, var(--drawer) 80%, white), var(--drawer) 60%)`,
          }}
        />
      ))}

      {/* the drawer front, with its label plate and a recessed pull */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 z-[80] flex w-full flex-col items-center justify-center gap-3 rounded-[4px]"
        style={{
          height: layout.frontHeight,
          background: 'var(--drawer)',
          boxShadow:
            '0 22px 30px -16px rgb(0 0 0 / 0.5), inset 0 1px 0 rgb(255 255 255 / 0.12), inset 0 -4px 0 rgb(0 0 0 / 0.25)',
        }}
      >
        <div className="flex flex-col items-center gap-1 rounded-[3px] bg-[#f6f5f1] px-6 py-1.5 text-[#141413] shadow-[inset_0_1px_2px_rgb(0_0_0/0.25)]">
          <span className="font-mono text-sm">Writing</span>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">Long reads</span>
        </div>
        <div className="h-3.5 w-[22%] max-w-32 min-w-16 rounded-full bg-black/60 shadow-[inset_0_3px_5px_rgb(0_0_0/0.6),0_1px_0_rgb(255_255_255/0.15)]" />
      </div>
    </div>
  );
}
