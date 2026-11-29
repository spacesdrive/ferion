import type { SoftwareId, Video } from '@/types/content';

export type WorkFilter = 'all' | SoftwareId;

export function filterVideos(videos: Video[], filter: WorkFilter): Video[] {
  if (filter === 'all') return videos;
  return videos.filter(video => video.software.includes(filter));
}

// the featured videos in the order given, then the rest newest first to fill up to `total`
export function previewOrder(videos: Video[], featuredSlugs: readonly string[], total: number): Video[] {
  const featured = featuredSlugs.flatMap(slug => videos.filter(video => video.slug === slug));
  const rest = videos.filter(video => !featured.includes(video));
  return [...featured, ...rest].slice(0, total);
}
