import { findSocial } from '@ferion/profile';
import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { FileText } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import Container from '@/components/layout/Container';
import WorkedWith from '@/components/hero/WorkedWith';
import profile from '@/data/profile';

const linkedin = findSocial('linkedin');

// one centred statement: who, what and the two ways to reach out, then the companies behind it
export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-dots absolute inset-0 -z-10" />
      <Container className="flex flex-col items-center pt-20 pb-16 text-center sm:pt-28 sm:pb-20">
        <Reveal className="flex flex-col items-center">
          <img
            src={profile.avatar}
            alt=""
            width="320"
            height="320"
            fetchPriority="high"
            className="size-16 rounded-full border border-line object-cover"
          />
          <p className="mt-5 text-[15px] font-medium text-muted-foreground">{profile.name}</p>
          <h1
            id="hero-heading"
            className="mt-3 max-w-[18ch] text-[clamp(2.4rem,6vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance"
          >
            {profile.tagline}
          </h1>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-pretty text-muted-foreground">
            I co-founded an <strong className="font-medium text-foreground">AI security</strong> startup, I&apos;m a{' '}
            <strong className="font-medium text-foreground">product management</strong> intern at Spotlit, and my growth
            pipelines at Runable helped reach <strong className="font-medium text-foreground">90M+ views</strong>.
          </p>

          <ul aria-label="Roles" className="mt-7 flex flex-wrap justify-center gap-2">
            {profile.roles.map(role => (
              <li key={role} className="rounded-sm border border-rule bg-card px-2.5 py-1 font-mono text-xs text-body">
                {role}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FaLinkedin className="size-4" aria-hidden="true" />
              Message on LinkedIn
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FileText className="size-4" aria-hidden="true" />
              Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-20 w-full">
          <WorkedWith />
        </Reveal>
      </Container>
    </section>
  );
}
