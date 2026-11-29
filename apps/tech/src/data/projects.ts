import twiligentLogo from '@/assets/projects/twiligent.svg';

export type ProjectLinkType = 'source' | 'live';

export interface Project {
  title: string;
  category: string;
  // one line on what it is, shown under the title
  description: string;
  logo: string;
  links: { type: ProjectLinkType; href: string }[];
}

const projects: Project[] = [
  {
    title: 'modelWrecker',
    category: 'AI Security',
    description: 'Red teams chatbots, agents and LLM APIs, and maps every finding to a known risk.',
    logo: 'https://vyra.aevrin.ai/apple-touch-icon.png',
    links: [{ type: 'live', href: 'https://vyra.aevrin.ai/' }],
  },
  {
    title: 'Luxe',
    category: 'AI',
    description: 'An AI commerce storefront.',
    logo: 'https://raw.githubusercontent.com/spacesdrive/luxe/main/frontend/public/favicon.jpg',
    links: [{ type: 'live', href: 'https://luxe.spacesdrive.cc' }],
  },
  {
    title: 'KineTube',
    category: 'Desktop',
    description: 'An offline desktop downloader.',
    logo: 'https://raw.githubusercontent.com/spacesdrive/kinetube/main/frontend/public/favicon.png',
    links: [{ type: 'live', href: 'https://kinetube.ujjwal.fyi' }],
  },
  {
    title: 'Twiligent',
    category: 'Analytics',
    description: 'A self-hosted dashboard for YouTube and Instagram analytics.',
    logo: twiligentLogo,
    links: [{ type: 'live', href: 'https://twiligent.spacesdrive.cc' }],
  },
];

export default projects;
