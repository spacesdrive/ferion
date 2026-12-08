import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { useRef } from 'react';
import LeadHeading from '@/components/layout/LeadHeading';
import FlowLines from '@ferion/ui/flow/FlowLines.tsx';
import ProjectCard from '@/components/projects/ProjectCard';
import Container from '@/components/layout/Container';
import projects from '@/data/projects';

const NEXT_LABELS = projects.slice(1).map(project => `Next: ${project.title}`);

// the projects as a prototype flow: cards zig-zag down the page, each line naming the next one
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
          intro="AI security, AI shopping, an offline downloader and a self-hosted dashboard. Click any card to open the live site."
        >
          Things I&apos;ve built
        </LeadHeading>

        {/* phones get narrower cards with more room between them, so each "Next" line has space to breathe */}
        <div ref={areaRef} className="relative mt-16 flex flex-col gap-28 sm:mt-20 sm:gap-14 lg:gap-16">
          <FlowLines areaRef={areaRef} cardsRef={cardsRef} labels={NEXT_LABELS} />
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              className={`relative w-[92%] self-center sm:w-full lg:w-[min(46rem,60%)] ${index % 2 === 1 ? 'lg:self-end' : 'lg:self-start'}`}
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
