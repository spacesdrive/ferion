// card images come from Pinterest pins; check each one's rights before relying on it
//   modelWrecker  https://www.pinterest.com/pin/920001030159736817/ (a still of Marvel's Ultron)
//   Luxe          https://www.pinterest.com/pin/1102256077573723869/
//   KineTube      https://www.pinterest.com/pin/4605071444286088576/ (illustration by The Epoch Times)
//   Twiligent     https://www.pinterest.com/pin/965599976383584966/
import kinetubeImage from '@/assets/projects/kinetube.webp';
import luxeImage from '@/assets/projects/luxe.webp';
import modelwreckerImage from '@/assets/projects/modelwrecker.webp';
import twiligentImage from '@/assets/projects/twiligent.webp';

export interface Project {
  title: string;
  category: string;
  // one short line on what it is, under the title
  summary: string;
  // what it does, one line each
  points: string[];
  image: string;
  // which part of the image stays in view when the card crops it
  imagePosition: string;
  // the whole card links to the live site, so the address itself never shows
  href: string;
}

const projects: Project[] = [
  {
    title: 'modelWrecker',
    category: 'AI Security',
    summary: 'An engine that attacks AI products before attackers do.',
    points: [
      'Red teams chatbots, agents and LLM APIs',
      'Runs on your machine with your own keys',
      'Gives proof you can replay for every finding',
      'Maps each finding to OWASP and MITRE ATLAS',
    ],
    image: modelwreckerImage,
    imagePosition: '45% 35%',
    href: 'https://vyra.aevrin.ai/',
  },
  {
    title: 'Luxe',
    category: 'AI Commerce',
    summary: 'A store with an AI shopping assistant built in.',
    points: [
      'Store API on Express, MongoDB and Redis',
      'Assistant streams answers from Llama 3.3',
      'Finds products with Pinecone vector search',
      'Stripe checkout and Cloudinary images',
    ],
    image: luxeImage,
    imagePosition: '50% 55%',
    href: 'https://luxe.spacesdrive.cc',
  },
  {
    title: 'KineTube',
    category: 'Desktop',
    summary: 'An offline downloader for YouTube and Instagram.',
    points: [
      'Saves YouTube video in up to 4K',
      'Downloads Instagram posts, Reels and stories',
      'Transcribes on your device in 12 languages',
      'Pause, resume and download in batches',
    ],
    image: kinetubeImage,
    imagePosition: '45% 50%',
    href: 'https://kinetube.ujjwal.fyi',
  },
  {
    title: 'Twiligent',
    category: 'Analytics',
    summary: 'A self-hosted dashboard for YouTube and Instagram.',
    points: [
      'YouTube and Instagram stats in one place',
      'Schedules and publishes Instagram posts',
      'Replies to comment keywords on its own',
      'Runs on Cloudflare Workers and Supabase',
    ],
    image: twiligentImage,
    imagePosition: '48% 50%',
    href: 'https://twiligent.ujjwal.fyi',
  },
];

export default projects;
