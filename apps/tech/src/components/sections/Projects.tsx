import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { useRef } from 'react';
import LeadHeading from '@/components/layout/LeadHeading';
import FlowLines from '@/components/projects/FlowLines';
import ProjectCard from '@/components/projects/ProjectCard';
import Container from '@/components/layout/Container';
import projects from '@/data/projects';

// the projects as a prototype flow: cards zig-zag down the page, joined by "On click" links
export default function Projects() {
  const areaRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>(projects.map(() => null));

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-rule">
      <Container className="py-20 sm:py-28">
        <LeadHeading
          id="projects"
          index="02"
          label="Projects"
          intro="AI red teaming, AI commerce, an offline desktop downloader and a self-hosted analytics dashboard."
        >
          Things I&apos;ve built
        </LeadHeading>

        <div ref={areaRef} className="relative mt-16 flex flex-col gap-14 sm:mt-20 lg:gap-16">
          <FlowLines areaRef={areaRef} cardsRef={cardsRef} label="On click" />
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              className={`relative w-full lg:w-[min(46rem,60%)] ${index % 2 === 1 ? 'lg:self-end' : 'lg:self-start'}`}
            >
              <ProjectCard
                project={project}
                index={index}
                ref={node => {
                  cardsRef.current[index] = node;
                }}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
