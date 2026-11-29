import Reveal from '@ferion/ui/motion/Reveal.tsx';
import Section from '@/components/layout/Section';
import SectionHeading from '@/components/layout/SectionHeading';
import ProjectRow from '@/components/projects/ProjectRow';
import projects from '@/data/projects';

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        id="projects"
        index="02"
        label="Projects"
        intro="AI red teaming, AI commerce, an offline desktop downloader and a self-hosted analytics dashboard."
      >
        Things I&apos;ve built
      </SectionHeading>

      <div className="focus-list flex flex-col divide-y divide-rule border-y border-rule">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={0.04 * index}>
            <ProjectRow project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
