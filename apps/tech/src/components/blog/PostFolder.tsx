import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import profile from '@/data/profile';
import type { BlogPost } from '@/types/blog';
import { TAB_HEIGHT } from './drawerLayout';

export interface FolderTone {
  background: string;
  text: string;
  // the chip behind the category name
  chip: string;
}

export interface PostFolderProps {
  post: BlogPost;
  index: number;
  tone: FolderTone;
  // which tab slot this folder uses, out of how many across
  column: number;
  columns: number;
  top: number;
  height: number;
  isRaised: boolean;
  isIntroDone: boolean;
  onRaise: () => void;
  onPeek: (isPeeking: boolean) => void;
}

const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const SPRING = { type: 'spring', stiffness: 240, damping: 30, mass: 1 } as const;
// each tab's share of the folder width, by how many tabs sit across
const tabWidthFor = (columns: number) => (columns >= 3 ? 32 : columns === 2 ? 49 : 60);

// one post as a hanging folder: its tab shows in the drawer, and the folder lifts out when picked
export default function PostFolder(props: PostFolderProps) {
  const { post, index, tone, column, columns, top, height, isRaised, isIntroDone, onRaise, onPeek } = props;
  const number = String(index + 1).padStart(2, '0');
  const tabWidth = tabWidthFor(columns);
  const tabLeft = columns > 1 ? (column * (100 - tabWidth)) / (columns - 1) : 0;
  const published = post.published_at ? dateFormat.format(new Date(post.published_at)) : null;
  const category = post.categories[0]?.name;

  return (
    <motion.div
      initial={false}
      animate={{ top }}
      transition={isIntroDone ? SPRING : { ...SPRING, delay: index * 0.07 }}
      onClick={isRaised ? undefined : onRaise}
      className="absolute left-[4%] flex w-[92%] flex-col rounded-[4px] px-5 pt-4 pb-5 sm:px-6"
      style={{
        height,
        zIndex: isRaised ? 60 : index + 1,
        background: tone.background,
        color: tone.text,
        borderTopLeftRadius: column === 0 ? 0 : undefined,
        borderTopRightRadius: column === columns - 1 && columns > 1 ? 0 : undefined,
        boxShadow: isRaised ? '0 26px 50px rgb(0 0 0 / 0.18)' : '0 -4px 14px rgb(0 0 0 / 0.1)',
        cursor: isRaised ? 'default' : 'pointer',
      }}
    >
      <button
        type="button"
        onClick={event => {
          event.stopPropagation();
          onRaise();
        }}
        onPointerEnter={() => onPeek(true)}
        onPointerLeave={() => onPeek(false)}
        aria-pressed={isRaised}
        aria-label={`Show ${post.title}`}
        className="absolute flex items-center justify-between gap-2 rounded-t-[4px] px-3 text-left whitespace-nowrap"
        style={{ top: -30, left: `${tabLeft}%`, width: `${tabWidth}%`, height: TAB_HEIGHT, background: tone.background }}
      >
        <span className="truncate text-[13px] font-semibold tracking-[-0.01em]">{post.title}</span>
        <span className="font-mono text-xs opacity-70">{number}</span>
      </button>

      <div className="flex items-center justify-between gap-3 font-mono text-xs">
        <span className="flex min-w-0 items-center gap-2 opacity-80">
          No. {number}
          {category && (
            <span className="truncate rounded-[3px] px-1.5 py-0.5" style={{ background: tone.chip }}>
              {category}
            </span>
          )}
        </span>
        {post.reading_minutes && <span className="shrink-0 opacity-70">{post.reading_minutes} min read</span>}
      </div>

      {/* the words on the left and the cover beside them, so the picture always gets its own room */}
      <div className="mt-4 grid min-h-0 flex-1 gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="line-clamp-3 text-[clamp(1.1rem,2.2vw,1.4rem)] leading-[1.25] font-medium tracking-[-0.02em] text-balance">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="line-clamp-2 text-[15px] leading-relaxed text-pretty opacity-75 sm:line-clamp-4">
              {post.excerpt}
            </p>
          )}
        </div>
        {post.cover_url && (
          <div className="relative min-h-28 overflow-hidden rounded-[3px] bg-black/10 max-sm:h-24 max-sm:min-h-0 max-sm:shrink-0">
            <img
              src={post.cover_url}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        )}
      </div>

      <div className="mt-auto pt-4">
        <div className="mb-4 h-px opacity-40" style={{ background: tone.text }} />
        <div className="flex items-center gap-3">
          <img src={profile.avatar} alt="" width="320" height="320" className="size-9 shrink-0 rounded-full object-cover" />
          <div className="flex min-w-0 flex-1 flex-col text-sm leading-tight">
            <span className="font-semibold">{profile.name}</span>
            {published && (
              <time dateTime={post.published_at ?? undefined} className="opacity-70">
                {published}
              </time>
            )}
          </div>
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isRaised ? 0 : -1}
            aria-hidden={!isRaised}
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold underline underline-offset-4 after:absolute after:inset-0"
            style={{ pointerEvents: isRaised ? 'auto' : 'none' }}
          >
            Read the post
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
