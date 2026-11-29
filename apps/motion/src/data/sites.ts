import aevrinImage from '@/assets/sites/aevrin.webp';
import blogImage from '@/assets/sites/blog.webp';
import kinetubeImage from '@/assets/sites/kinetube.webp';
import luxeImage from '@/assets/sites/luxe.webp';
import twiligentImage from '@/assets/sites/twiligent.webp';
import uemsAgencyImage from '@/assets/sites/uems-agency.webp';
import uemsPulseImage from '@/assets/sites/uems-pulse.webp';
import varqImage from '@/assets/sites/varq.webp';
import vyraImage from '@/assets/sites/vyra.webp';
import type { Site } from '@/types/content';

// live sites, newest first; the home page shows the first six
const sites: Site[] = [
  {
    slug: 'aevrin',
    name: 'Aevrin',
    url: 'https://aevrin.ai',
    category: 'Company website',
    description: 'The home of Aevrin, the security layer for AI-native software, and the two products it makes.',
    image: aevrinImage,
    points: [
      "Home of Aevrin's two security products",
      'Varq for agents, MCP servers and skills',
      'Vyra for the AI apps you ship',
      'Waitlist and demo request flows',
    ],
    clip: '/clips/aevrin-hero',
  },
  {
    slug: 'vyra',
    name: 'Vyra',
    url: 'https://vyra.aevrin.ai',
    category: 'Product website',
    description:
      'modelWrecker attacks the chatbots, agents and AI tools you own, on your own machine, and shows proof you can replay.',
    image: vyraImage,
    points: [
      'The product site for modelWrecker',
      'Red teams chatbots and agents',
      'Runs on your own machine',
      'Shows proof you can replay',
    ],
    clip: '/clips/vyra-hero',
  },
  {
    slug: 'varq',
    name: 'Varq',
    url: 'https://varq.aevrin.ai',
    category: 'Product website',
    description: 'One MCP install that scans MCP servers, inspects skills and reviews the code your AI agents write.',
    image: varqImage,
    points: [
      'One MCP install for AI coding agents',
      'Scans the MCP servers agents use',
      'Inspects the skills they load',
      'Reviews the code AI agents write',
    ],
    clip: '/clips/varq-hero',
  },
  {
    slug: 'twiligent',
    name: 'Twiligent',
    url: 'https://twiligent.ujjwal.fyi',
    category: 'Analytics app',
    description: 'YouTube, Instagram and Reddit numbers side by side, on accounts you own and with no subscription.',
    image: twiligentImage,
    points: [
      'YouTube and Instagram side by side',
      'Runs on accounts you own',
      'No subscription to pay',
      'Docs for running your own copy',
    ],
    clip: '/clips/twiligent-hero',
  },
  {
    slug: 'kinetube',
    name: 'KineTube',
    url: 'https://kinetube.ujjwal.fyi',
    category: 'Desktop app',
    description:
      'A free desktop app that saves YouTube and Instagram videos and transcribes them on your own computer.',
    image: kinetubeImage,
    points: [
      'Saves YouTube and Instagram videos',
      'Transcribes on your own computer',
      'Free download for Windows',
      'Docs and release notes',
    ],
    clip: '/clips/kinetube-hero',
  },
  {
    slug: 'uems-ventures',
    name: 'UEMS Ventures',
    url: 'https://uemsventures.com',
    category: 'Client website',
    description:
      'The website for a Mumbai consultancy that helps students with career guidance, study abroad and migration.',
    image: uemsAgencyImage,
    points: [
      'Study abroad and migration help',
      'Career counselling to find a direction',
      'Profile building with expert mentors',
      'Support from application to arrival',
    ],
    clip: '/clips/uems-ventures-hero',
  },
  {
    slug: 'luxe',
    name: 'Luxe',
    url: 'https://luxe.spacesdrive.cc',
    category: 'AI store',
    description: 'A fake luxury store with a very real AI shopping assistant inside it.',
    image: luxeImage,
    points: [
      'AI shopping assistant built in',
      'Finds products by meaning',
      'Stripe checkout and coupons',
      'Light and dark themes',
    ],
    clip: '/clips/luxe-hero',
  },
  {
    slug: 'uems-pulse',
    name: 'UEMS Pulse',
    url: 'https://uems-pulse.spacesdrive.cc',
    category: 'Client website',
    description: 'A faster, content-first version of the UEMS Ventures site, built around its guides and blog.',
    image: uemsPulseImage,
    points: [
      'A faster take on the UEMS site',
      'Built around its guides and blog',
      'Fast and accessible by design',
    ],
    clip: '/clips/uems-pulse-hero',
  },
  {
    slug: 'blog',
    name: "Ujjwal's Blog",
    url: 'https://blog.ujjwal.fyi',
    category: 'Blog',
    description: 'Long reads on backends, growth systems and AI security, with its own editor and publishing flow.',
    image: blogImage,
    points: [
      'Essays on backends and AI security',
      'Its own editor and publishing flow',
      'Its posts feed my tech portfolio',
    ],
    clip: '/clips/blog-hero',
  },
];

export default sites;

export function findSite(slug: string): Site | undefined {
  return sites.find(site => site.slug === slug);
}
