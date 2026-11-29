import { motion, type Variants } from 'motion/react';
import { ArrowDown, FileText } from 'lucide-react';
import Container from '@/components/layout/Container';
import WorkedWith from '@/components/hero/WorkedWith';
import experience from '@/data/experience';
import profile from '@/data/profile';

const current = experience.find(item => item.end === null);

// each line arrives a beat after the one above, coming into focus as it rises
const STAGGER: Variants = { shown: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };
const RISE: Variants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

// the name, what I do and where I am now; nothing else competes for the first look
export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-light absolute inset-0 -z-10" />
      <Container className="flex min-h-[calc(100svh-4rem)] flex-col justify-center py-24">
        <motion.div initial="hidden" animate="shown" variants={STAGGER} className="flex flex-col items-start">
          {current && (
            <motion.a
              variants={RISE}
              href="#experience"
              className="mb-8 inline-flex items-center gap-2.5 rounded-sm border border-rule bg-card/70 py-1 pr-3 pl-1 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <img src={profile.avatar} alt="" width="320" height="320" className="size-6 rounded-full object-cover" />
              <span className="font-medium text-accent">Now</span>
              {current.role}, {current.company}
            </motion.a>
          )}

          <motion.h1
            variants={RISE}
            id="hero-heading"
            className="text-[clamp(3rem,8.5vw,10rem)] leading-[0.95] font-semibold tracking-[-0.05em]"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={RISE}
            className="mt-6 max-w-[30ch] text-[clamp(1.15rem,2.2vw,1.4rem)] leading-snug text-pretty text-muted-foreground"
          >
            {profile.tagline}.
          </motion.p>

          <motion.div variants={RISE} className="mt-10 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">
              Get in touch
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FileText className="size-4" aria-hidden="true" />
              Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-24 flex flex-wrap items-end justify-between gap-8"
        >
          <WorkedWith />
          <a
            href="#experience"
            aria-label="Scroll to experience"
            className="grid size-10 place-items-center rounded-sm border border-rule text-muted-foreground transition-colors hover:text-foreground max-sm:hidden"
          >
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
