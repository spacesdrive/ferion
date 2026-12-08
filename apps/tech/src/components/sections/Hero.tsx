import { motion, type Variants } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import PortraitFrame from '@/components/hero/PortraitFrame';
import RoleEditor from '@/components/hero/RoleEditor';
import WorkedWith from '@/components/hero/WorkedWith';
import Container from '@/components/layout/Container';
import FillButton from '@/components/ui/FillButton';
import experience from '@/data/experience';
import profile from '@/data/profile';
import useGuide from '@/hooks/useGuide';
import { openDirectMessage } from '@/lib/directMessage';
import portrait from '@/assets/brand/portrait.webp';

const current = experience.find(item => item.end === null);

// the two teammates in the "shared file": the same person wearing two hats
const EDITOR = 'Ujjwal · Dev';
const REVIEWER = 'Ujjwal · PM';
const REVIEW_NOTES = ['Ship it Friday?', 'Can we test this with users?', 'What does the data say?', 'Looks good to merge'];

const EASE = [0.16, 1, 0.3, 1] as const;

// each block arrives a beat after the one above
const STAGGER: Variants = { shown: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };
const RISE: Variants = {
  hidden: { opacity: 0, y: 16, filter: 'blur(6px)' },
  shown: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
};

// the name types itself in, letter by letter
const LETTERS: Variants = { shown: { transition: { staggerChildren: 0.03, delayChildren: 0.25 } } };
const LETTER: Variants = {
  hidden: { opacity: 0, y: '0.35em' },
  shown: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function Name({ text }: { text: string }) {
  const words = `${text},`.split(' ');
  return (
    <motion.span variants={LETTERS} className="inline-block">
      {words.map((word, index) => (
        <span key={word} className="whitespace-nowrap">
          {Array.from(word).map((letter, position) => (
            <motion.span key={position} variants={LETTER} className="inline-block">
              {letter}
            </motion.span>
          ))}
          {index < words.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  );
}

// "Hello, I am / Ujjwal Kumar Rai, / a Backend Developer", beside the portrait as a selected layer
export default function Hero() {
  const nameRef = useGuide<HTMLSpanElement>();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="relative overflow-x-clip">
      <Container className="grid min-h-[calc(100svh-4rem)] items-center gap-x-12 gap-y-24 pt-16 pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,29rem)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,34rem)]">
        <motion.div initial="hidden" animate="shown" variants={STAGGER} className="flex min-w-0 flex-col items-start">
          {current && (
            <motion.a
              variants={RISE}
              href="#experience"
              className="mb-10 inline-flex items-center gap-2.5 rounded-sm border border-rule bg-card/70 py-1 pr-3 pl-1 text-sm text-muted-foreground backdrop-blur transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <img src={profile.avatar} alt="" width="320" height="320" className="size-6 rounded-full object-cover" />
              <span className="font-medium text-accent">Now</span>
              {current.role}, {current.company}
            </motion.a>
          )}

          <h1
            id="hero-heading"
            className="text-[clamp(2.1rem,8.6vw,3.6rem)] leading-[1.08] font-semibold tracking-[-0.045em] lg:text-[clamp(3.4rem,4.7vw,6rem)]"
          >
            <motion.span variants={RISE} className="block text-muted-foreground/80">
              Hello, I am
            </motion.span>
            <span ref={nameRef} className="block w-fit">
              <Name text={profile.name} />
            </span>
            <span className="sr-only">{profile.roles.join(', ')}</span>
          </h1>
          <motion.p
            variants={RISE}
            aria-hidden="true"
            // raised so the teammate's cursor, drifting below this line, passes over the tagline instead of under it
            className="relative z-10 text-[clamp(2.1rem,8.6vw,3.6rem)] leading-[1.08] font-semibold tracking-[-0.045em] lg:text-[clamp(3.4rem,4.7vw,6rem)]"
          >
            <RoleEditor roles={profile.roles} collaborator={EDITOR} />
          </motion.p>

          <motion.p
            variants={RISE}
            className="mt-10 max-w-[40ch] text-[clamp(1rem,1.4vw,1.15rem)] leading-relaxed text-pretty text-muted-foreground"
          >
            {profile.tagline}.
          </motion.p>

          <motion.div variants={RISE} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <FillButton onClick={() => openDirectMessage()}>Get in touch</FillButton>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="quiet-link">
              <span>Read my resume</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div variants={RISE} className="mt-16">
            <WorkedWith />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          className="mx-auto w-full max-w-[24rem] pt-7 lg:mr-0 lg:w-[min(100%,calc((100svh-19rem)*0.8))] lg:max-w-none"
        >
          <PortraitFrame
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            fileName="ujjwal-portrait.webp"
            collaborator={REVIEWER}
            comments={REVIEW_NOTES}
          />
        </motion.div>
      </Container>
    </section>
  );
}
