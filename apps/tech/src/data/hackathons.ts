import auraversePhoto from '../assets/hackathons/auraverse-deepfake-detection.webp';
import campusFundPhoto from '../assets/hackathons/campus-fund-aegis-ai.webp';
import launchPadPhoto from '../assets/hackathons/launchpad-aegis-ai.webp';
import monadBlitzPhoto from '../assets/hackathons/monad-blitz-agentshield.webp';

export interface Hackathon {
  event: string;
  location: string | null;
  year: string;
  result: string;
  // 1, 2 or 3 for a podium finish; null for a mention
  placement: number | null;
  project: string;
  description: string;
  photo: string;
}

const hackathons: Hackathon[] = [
  {
    event: 'Monad Blitz',
    location: 'Bangalore',
    year: '2026',
    result: 'Special Mention',
    placement: null,
    project: 'AgentShield',
    description:
      'AgentShield runs safety checks against agent endpoints, makes a tamper-resistant proof of the result and records the score through ERC-8004 style validation.',
    photo: monadBlitzPhoto,
  },
  {
    event: 'LaunchPad',
    location: 'Bangalore',
    year: '2026',
    result: 'Second Place',
    placement: 2,
    project: 'Aegis AI',
    description: 'Pitched Aegis AI to the judges Saad Jamal, Rishav Agarwal and Abhimanyu Saxena.',
    photo: launchPadPhoto,
  },
  {
    event: 'Campus Fund Hackathon',
    location: null,
    year: '2025',
    result: 'Third Place',
    placement: 3,
    project: 'Aegis AI',
    description:
      'Built the first version of Aegis AI. It tests AI chatbots for jailbreaks, prompt injections, data leaks, policy violations and harmful outputs.',
    photo: campusFundPhoto,
  },
  {
    event: 'Auraverse 2.0',
    location: 'Bangalore',
    year: '2025',
    result: 'Second Place',
    placement: 2,
    project: 'Deepfake Detection System',
    description:
      'Built a deepfake detection pipeline where you train your own model and run it on images, with room to extend it to video.',
    photo: auraversePhoto,
  },
];

export default hackathons;
