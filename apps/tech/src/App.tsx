import { MotionConfig } from 'motion/react';
import DmLauncher from '@/components/dm/DmLauncher';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Blog from '@/components/sections/Blog';
import Experience from '@/components/sections/Experience';
import Hackathons from '@/components/sections/Hackathons';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import useBlogPosts from '@/hooks/useBlogPosts';

export default function App() {
  const posts = useBlogPosts();
  const hasPosts = posts.length > 0;

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="btn btn-primary fixed top-3 left-3 z-50 -translate-y-20 focus:translate-y-0">
        Skip to content
      </a>

      <Header showWriting={hasPosts} />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Hackathons />
        <Blog posts={posts} />
      </main>
      <Footer showWriting={hasPosts} />
      <DmLauncher />
    </MotionConfig>
  );
}
