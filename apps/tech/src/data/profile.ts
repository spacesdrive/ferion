import { person } from '@ferion/profile';
// a square grayscale crop of brand/portrait.webp, centred on the face
import avatar from '../assets/brand/avatar.webp';

const profile = {
  ...person,
  // the hero headline and the footer line
  tagline: 'I build backends, AI security tools and the automation that helps products grow',
  // shown as small chips under the hero text
  roles: ['Backend Developer', 'Growth Expert', 'Otaku', 'Polyhistor'],
  avatar,
};

export default profile;
