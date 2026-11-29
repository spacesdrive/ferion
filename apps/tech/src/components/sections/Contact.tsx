import { findSocial, socials } from '@ferion/profile';
import Reveal from '@ferion/ui/motion/Reveal.tsx';
import { FileText } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';
import Section from '@/components/layout/Section';
import SectionHeading from '@/components/layout/SectionHeading';
import SocialIcon from '@/components/ui/SocialIcon';
import profile from '@/data/profile';

const linkedin = findSocial('linkedin');

export interface ContactProps {
  // Contact follows Writing, which only renders when the blog has posts
  index?: string;
}

export default function Contact({ index = '05' }: ContactProps) {
  return (
    <Section id="contact">
      <SectionHeading id="contact" index={index} label="Contact">
        Let&apos;s build something
      </SectionHeading>

      <Reveal className="flex flex-col gap-8">
        <div className="flex flex-col gap-5">
          <p className="max-w-[52ch] text-lg leading-relaxed text-pretty text-body">
            The quickest way to reach me is a message on LinkedIn. I&apos;m also around on every platform below.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FaLinkedin className="size-4" aria-hidden="true" />
              Message on LinkedIn
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FileText className="size-4" aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>

        <ul
          aria-label="Social profiles"
          className="grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-2"
        >
          {socials.map(social => (
            <li key={social.id} className="bg-card sm:[&:last-child:nth-child(odd)]:col-span-2">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 px-4 py-3.5 transition-colors hover:bg-background"
              >
                <SocialIcon
                  id={social.id}
                  className="size-[18px] shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                />
                <span className="text-[15px] font-medium">{social.label}</span>
                <span className="ml-auto truncate font-mono text-xs text-muted-foreground">{social.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
