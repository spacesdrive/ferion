import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Mark from '@/components/brand/Mark';
import {
  IDS_WITH_WRITING,
  IDS_WITHOUT_WRITING,
  LINKS_WITH_WRITING,
  LINKS_WITHOUT_WRITING,
} from '@/components/navigation/navLinks';
import NavList from '@/components/navigation/NavList';
import ThemeToggle from '@/components/navigation/ThemeToggle';
import profile from '@/data/profile';
import useActiveSection from '@/hooks/useActiveSection';
import Container from './Container';

export interface HeaderProps {
  // the Writing link follows the Writing section, which only renders when the blog has posts
  showWriting: boolean;
}

// a slim bar that stays on top while reading; the links fold into a menu on small screens
export default function Header({ showWriting }: HeaderProps) {
  const links = showWriting ? LINKS_WITH_WRITING : LINKS_WITHOUT_WRITING;
  const active = useActiveSection(showWriting ? IDS_WITH_WRITING : IDS_WITHOUT_WRITING);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-6">
        <a href="#hero" aria-label={`${profile.name}, home`} className="flex items-center gap-2.5">
          <Mark className="h-7 w-auto" />
          <span className="text-lg font-semibold tracking-[-0.03em]">{profile.wordmark}</span>
        </a>

        <nav aria-label="Primary" className="ml-auto max-md:hidden">
          <NavList links={links} active={active} />
        </nav>

        <div className="flex items-center gap-1 max-md:ml-auto">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen(isOpen => !isOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="grid size-9 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground md:hidden"
          >
            {isMenuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Primary" className="border-t border-rule md:hidden">
          <Container>
            <NavList links={links} active={active} isStacked onNavigate={() => setIsMenuOpen(false)} />
          </Container>
        </nav>
      )}
    </header>
  );
}
