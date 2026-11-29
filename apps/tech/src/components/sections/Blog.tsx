import Reveal from '@ferion/ui/motion/Reveal.tsx';
import PostDrawer from '@/components/blog/PostDrawer';
import Container from '@/components/layout/Container';
import LeadHeading from '@/components/layout/LeadHeading';
import type { BlogPost } from '@/types/blog';

export interface BlogProps {
  posts: BlogPost[];
}

// renders only when blog.ujjwal.fyi has published posts
export default function Blog({ posts }: BlogProps) {
  if (posts.length === 0) return null;

  return (
    <section id="blog" aria-labelledby="blog-heading" className="border-t border-rule">
      <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,46rem)] lg:items-center">
        <LeadHeading
          id="blog"
          index="04"
          label="Writing"
          intro="Pick a folder to pull a post out of the drawer, or use the arrow keys."
        >
          Long reads
        </LeadHeading>
        <Reveal>
          <PostDrawer posts={posts} />
        </Reveal>
      </Container>
    </section>
  );
}
