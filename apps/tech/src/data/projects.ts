import kinetubeShot from '@/assets/projects/kinetube.webp';
import luxeShot from '@/assets/projects/luxe.webp';
import twiligentShot from '@/assets/projects/twiligent.webp';
import vyraShot from '@/assets/projects/vyra.webp';

export interface Project {
  title: string;
  category: string;
  // one or two lines on what it is, shown under the title
  description: string;
  // a screenshot of the live site; the whole card links there, so the address itself never shows
  image: string;
  href: string;
}

const projects: Project[] = [
  {
    title: 'modelWrecker',
    category: 'AI Security',
    description: 'Red teams chatbots, agents and LLM APIs, and maps every finding to a known risk.',
    image: vyraShot,
    href: 'https://vyra.aevrin.ai/',
  },
  {
    title: 'Luxe',
    category: 'AI Commerce',
    description: 'An AI commerce storefront with a shopping assistant that streams its answers and finds products by meaning.',
    image: luxeShot,
    href: 'https://luxe.spacesdrive.cc',
  },
  {
    title: 'KineTube',
    category: 'Desktop',
    description: 'An offline desktop downloader for YouTube and Instagram, with transcription that runs on your machine.',
    image: kinetubeShot,
    href: 'https://kinetube.ujjwal.fyi',
  },
  {
    title: 'Twiligent',
    category: 'Analytics',
    description: 'A self-hosted dashboard for YouTube and Instagram analytics.',
    image: twiligentShot,
    href: 'https://twiligent.ujjwal.fyi',
  },
];

export default projects;
