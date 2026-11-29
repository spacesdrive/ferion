import { person } from '@ferion/profile';
// a square grayscale crop of brand/portrait.webp, centred on the face
import avatar from '../assets/brand/avatar.webp';

const profile = {
  ...person,
  // the hero headline and the footer line
  tagline: 'Backend engineer building AI security and growth systems',
  // shown as small chips under the hero text
  roles: ['Backend Developer', 'Growth Expert', 'Otaku', 'Polyhistor'],
  avatar,
};

export default profile;
