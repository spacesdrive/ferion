import type { BlogPost } from '@/types/blog';

export interface BlogCoverProps {
  post: BlogPost;
}

export default function BlogCover({ post }: BlogCoverProps) {
  if (post.cover_url) {
    return (
      <div className="overflow-hidden rounded-sm border border-rule bg-card">
        <img
          src={post.cover_url}
          alt=""
          width="1100"
          height="619"
          loading="lazy"
          decoding="async"
          className="mono-img aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
    );
  }

  // no cover: the title set large on the dot grid, so the card keeps its shape
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-video items-end overflow-hidden rounded-sm border border-rule bg-card p-6"
    >
      <div className="hero-dots absolute inset-0" />
      <p className="relative line-clamp-3 text-2xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
        {post.title}
      </p>
    </div>
  );
}
