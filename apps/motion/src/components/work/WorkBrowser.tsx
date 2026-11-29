import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { useState } from 'react';
import { findSoftware } from '@/data/software';
import videos from '@/data/videos';
import type { Video } from '@/types/content';
import FilterChips from './FilterChips';
import ToolkitFolder from './ToolkitFolder';
import VideoDialog from './VideoDialog';
import VideoRow from './VideoRow';
import { filterVideos, previewOrder, type WorkFilter } from './workFilter';

function describeFilter(count: number, toolName: string | null): string {
  if (!toolName) return `All ${count} pieces`;
  if (count === 0) return `Nothing made with ${toolName} is up yet`;
  return `${count} made with ${toolName}`;
}

export interface WorkPreview {
  aspect: Video['aspect'];
  featuredSlugs: readonly string[];
  total: number;
}

export interface WorkBrowserProps {
  // the home page shows one short row with no title: the featured films in order
  preview?: WorkPreview;
}

// the toolkit folder, the filter chips and the two video rows, shared by the home and work pages
export default function WorkBrowser({ preview }: WorkBrowserProps) {
  const [filter, setFilter] = useState<WorkFilter>('all');
  const [openVideo, setOpenVideo] = useState<Video | null>(null);
  const shown = filterVideos(videos, filter);
  const toolName = filter === 'all' ? null : findSoftware(filter).label;

  return (
    <>
      <Reveal className="mt-12 grid items-center gap-10 rounded-[2rem] bg-mist p-6 sm:p-10 lg:grid-cols-[420px_minmax(0,1fr)]">
        <ToolkitFolder filter={filter} onChange={setFilter} />
        <div className="flex flex-col gap-5">
          <p aria-live="polite" className="text-2xl font-medium tracking-tight sm:text-3xl">
            {describeFilter(shown.length, toolName)}
          </p>
          <FilterChips filter={filter} onChange={setFilter} />
        </div>
      </Reveal>

      <div className="mt-14 flex flex-col gap-14">
        {preview ? (
          <VideoRow
            videos={previewOrder(
              shown.filter(video => video.aspect === preview.aspect),
              preview.featuredSlugs,
              preview.total,
            )}
            aspect={preview.aspect}
            onOpen={setOpenVideo}
          />
        ) : (
          <>
            <VideoRow title="Reels, Shorts and TikTok (9:16)" videos={shown} aspect="9:16" onOpen={setOpenVideo} />
            <VideoRow title="Square posts (1:1)" videos={shown} aspect="1:1" onOpen={setOpenVideo} />
            <VideoRow title="YouTube and web (16:9)" videos={shown} aspect="16:9" onOpen={setOpenVideo} />
          </>
        )}
      </div>

      <VideoDialog video={openVideo} onClose={() => setOpenVideo(null)} />
    </>
  );
}
