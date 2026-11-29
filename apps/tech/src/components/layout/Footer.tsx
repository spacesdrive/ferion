import { socials } from '@ferion/profile';
import Mark from '@/components/brand/Mark';
import { LINKS_WITH_WRITING } from '@/components/navigation/navLinks';
import SocialIcon from '@/components/ui/SocialIcon';
import profile from '@/data/profile';
import Container from './Container';

const SITES = [
  { label: 'Blog', href: profile.sites.blog },
  { label: 'Motion work', href: profile.sites.motion },
  { label: 'Resume', href: profile.resumeUrl },
];

export interface FooterProps {
  showWriting: boolean;
}

// who this is and where else to find me, then the name set huge and fading into the edge
export default function Footer({ showWriting }: FooterProps) {
  const sections = showWriting ? LINKS_WITH_WRITING : LINKS_WITH_WRITING.filter(link => link.id !== 'blog');

  return (
    <footer className="relative overflow-hidden border-t border-rule">
      <Container className="grid gap-12 pt-16 pb-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="flex max-w-sm flex-col gap-4">
          <a href="#hero" className="flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
            <Mark className="h-7 w-auto" />
            <span className="text-lg font-semibold tracking-[-0.03em]">{profile.wordmark}</span>
          </a>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{profile.tagline}.</p>
          <ul aria-label="Social profiles" className="flex flex-wrap gap-1">
            {socials.map(social => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                >
                  <SocialIcon id={social.id} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-12 text-[15px]">
          <nav aria-label="Sections" className="flex flex-col gap-3">
            <p className="font-medium">Sections</p>
            {sections.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Elsewhere" className="flex flex-col gap-3">
            <p className="font-medium">Elsewhere</p>
            {SITES.map(site => (
              <a
                key={site.label}
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {site.label}
              </a>
            ))}
          </nav>
        </div>
      </Container>

      <Container className="flex flex-wrap items-center justify-between gap-4 border-t border-rule py-6 text-sm text-muted-foreground">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#hero" className="link">
          Back to top
        </a>
      </Container>

      <p
        aria-hidden="true"
        className="footer-wordmark pointer-events-none -mb-[0.18em] text-center text-[clamp(6rem,24vw,22rem)] leading-[0.85] font-semibold tracking-[-0.07em] select-none"
      >
        {profile.wordmark}
      </p>
    </footer>
  );
}
