import type { BlogPost } from '@/types/blog';
import BlogCover from './BlogCover';

// more than a few tags turns the card footer into noise
const MAX_CATEGORIES = 3;
const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  const published = post.published_at ? new Date(post.published_at) : null;

  return (
    <article className="panel group relative flex h-full flex-col overflow-hidden transition-colors hover:border-line">
      <BlogCover post={post} />

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <p className="label">
          {published && <time dateTime={post.published_at ?? undefined}>{dateFormat.format(published)}</time>}
          {post.reading_minutes && <> · {post.reading_minutes} min read</>}
        </p>
        <h3 className="text-lg leading-snug font-semibold tracking-[-0.02em] text-balance">
          <a href={post.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
            {post.title}
          </a>
        </h3>
        {post.excerpt && (
          <p className="line-clamp-3 text-[15px] leading-relaxed text-pretty text-muted-foreground">{post.excerpt}</p>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
          {post.categories.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="Categories">
              {post.categories.slice(0, MAX_CATEGORIES).map(category => (
                <li
                  key={category.name}
                  className="rounded-sm border border-rule px-1.5 py-0.5 font-mono text-[11px] text-body"
                >
                  {category.name}
                </li>
              ))}
            </ul>
          )}
          <span className="ml-auto text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
            Read on the blog
          </span>
        </div>
      </div>
    </article>
  );
}
