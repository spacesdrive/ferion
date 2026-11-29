import { socials } from '@ferion/profile';
import { ArrowUp, FileText, MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { LINKS_WITH_WRITING } from '@/components/navigation/navLinks';
import profile from '@/data/profile';
import useGuide from '@/hooks/useGuide';
import { openDirectMessage } from '@/lib/directMessage';
import Container from './Container';
import FooterWordmark from './FooterWordmark';
import LocalTime from './LocalTime';

const SITES = [
  { label: 'Blog', href: profile.sites.blog },
  { label: 'Motion work', href: profile.sites.motion },
  { label: 'Resume', href: profile.resumeUrl },
];

export interface FooterProps {
  showWriting: boolean;
}

function LinkColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-3 text-[15px]">
      <p className="font-mono text-[11px] tracking-[0.14em] text-[#6f6f6f] uppercase">{title}</p>
      {children}
    </nav>
  );
}

const LINK = 'w-fit text-[#cfcfcf] transition-colors hover:text-lime';

// the contact block on a dark panel, then my full name set across the whole width
export default function Footer({ showWriting }: FooterProps) {
  const sections = (showWriting ? LINKS_WITH_WRITING : LINKS_WITH_WRITING.filter(link => link.id !== 'blog')).filter(
    link => link.id !== 'contact',
  );
  const headingRef = useGuide<HTMLHeadingElement>();

  return (
    <footer id="contact" aria-labelledby="contact-heading" className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="overflow-hidden rounded-[6px] bg-night text-[#f4f4f4] [--guide:rgb(244_244_244/0.22)] dark:ring-1 dark:ring-white/10">
        <Container className="grid gap-16 pt-20 pb-14 sm:pt-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col items-start">
            <h2
              ref={headingRef}
              id="contact-heading"
              className="w-fit text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.05em]"
            >
              Let&apos;s work together.
            </h2>
            <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-pretty text-[#a3a3a3]">
              The quickest way to reach me is a message. Pick the app you use and write a note, and I&apos;ll take you straight to my DMs.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openDirectMessage()}
                className="btn bg-lime text-[#0a0a0a] hover:bg-[#e4ff7a]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Send me a message
              </button>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn border border-white/15 text-[#f4f4f4] hover:border-white/40"
              >
                <FileText className="size-4" aria-hidden="true" />
                Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <LinkColumn title="Sections">
              {sections.map(link => (
                <a key={link.id} href={`#${link.id}`} className={LINK}>
                  {link.label}
                </a>
              ))}
            </LinkColumn>
            <LinkColumn title="Elsewhere">
              {SITES.map(site => (
                <a key={site.label} href={site.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {site.label}
                </a>
              ))}
            </LinkColumn>
            <LinkColumn title="Social">
              {socials.map(social => (
                <a key={social.id} href={social.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                  {social.label}
                </a>
              ))}
            </LinkColumn>
          </div>
        </Container>

        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[13px] text-[#8a8a8a]">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <LocalTime />
          <a href="#hero" className="inline-flex items-center gap-1.5 text-[#cfcfcf] transition-colors hover:text-lime">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </Container>

        <Container>
          <FooterWordmark text={profile.name} />
        </Container>
      </div>
    </footer>
  );
}
