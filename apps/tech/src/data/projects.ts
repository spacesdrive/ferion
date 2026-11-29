import twiligentLogo from '@/assets/projects/twiligent.svg';

export type ProjectLinkType = 'source' | 'live';

export interface Project {
  title: string;
  category: string;
  logo: string;
  links: { type: ProjectLinkType; href: string }[];
}

const projects: Project[] = [
  {
    title: 'modelWrecker',
    category: 'AI Security',
    logo: 'https://vyra.aevrin.ai/apple-touch-icon.png',
    links: [
      { type: 'source', href: 'https://github.com/Aevrin-ai/modelWrecker' },
      { type: 'live', href: 'https://vyra.aevrin.ai/' },
    ],
  },
  {
    title: 'Luxe',
    category: 'AI',
    logo: 'https://raw.githubusercontent.com/spacesdrive/luxe/main/frontend/public/favicon.jpg',
    links: [
      { type: 'source', href: 'https://github.com/spacesdrive/luxe' },
      { type: 'live', href: 'https://luxe.spacesdrive.cc' },
    ],
  },
  {
    title: 'KineTube',
    category: 'Desktop',
    logo: 'https://raw.githubusercontent.com/spacesdrive/kinetube/main/frontend/public/favicon.png',
    links: [
      { type: 'source', href: 'https://github.com/spacesdrive/kinetube' },
      { type: 'live', href: 'https://kinetube.ujjwal.fyi' },
    ],
  },
  {
    title: 'Twiligent',
    category: 'Analytics',
    logo: twiligentLogo,
    links: [{ type: 'live', href: 'https://twiligent.spacesdrive.cc' }],
  },
];

export default projects;
