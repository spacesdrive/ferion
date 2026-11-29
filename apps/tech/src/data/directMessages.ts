import { findSocial } from '@ferion/profile';

export type ChannelId = 'instagram' | 'whatsapp' | 'x' | 'linkedin' | 'reddit';

export interface Channel {
  id: ChannelId;
  label: string;
  // shown under my name in the chat header
  handle: string;
  // the profile page, for the "View profile" button
  profileUrl: string;
  // opens a chat with me; the text is filled in where the platform supports it
  chatUrl: (text: string) => string;
  // also copy the text, where the platform can't fill it in or its app may drop it
  copiesText: boolean;
  // shown after Send, so the visitor knows what to do in the app
  afterSend: string;
}

const encode = encodeURIComponent;

// WhatsApp wants the number in international format: country code and number, digits only
const WHATSAPP_NUMBER = '919877429025';
// X addresses a chat by the account's numeric id, which never changes when the handle does
const X_USER_ID = '1760269624057167872';
// LinkedIn addresses a new message by the member id from the profile's Message button
const LINKEDIN_MEMBER_ID = 'ACoAAFgtCIYB0JM5RWce4vP7Jicl2aAEW1debBA';
const INSTAGRAM_USERNAME = 'ujjwalkr.ai';
const REDDIT_USERNAME = 'codewithujjwal';

const channels: Channel[] = [
  {
    id: 'instagram',
    afterSend: 'Copied. Paste it when Instagram opens.',
    label: 'Instagram',
    handle: findSocial('instagram').handle.replace('@', ''),
    profileUrl: findSocial('instagram').href,
    // Meta's ig.me link opens the chat but has no way to fill in text
    chatUrl: () => `https://ig.me/m/${INSTAGRAM_USERNAME}`,
    copiesText: true,
  },
  {
    id: 'whatsapp',
    afterSend: 'Opening WhatsApp with your message typed in.',
    label: 'WhatsApp',
    handle: '+91 98774 29025',
    profileUrl: `https://wa.me/${WHATSAPP_NUMBER}`,
    chatUrl: text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encode(text)}`,
    copiesText: false,
  },
  {
    id: 'x',
    afterSend: 'Copied, and opening X.',
    label: 'X',
    handle: findSocial('x').handle,
    profileUrl: findSocial('x').href,
    chatUrl: text => `https://x.com/messages/compose?recipient_id=${X_USER_ID}&text=${encode(text)}`,
    copiesText: true,
  },
  {
    id: 'linkedin',
    afterSend: 'Copied, and opening LinkedIn.',
    label: 'LinkedIn',
    handle: findSocial('linkedin').handle,
    profileUrl: findSocial('linkedin').href,
    chatUrl: text =>
      `https://www.linkedin.com/messaging/compose/?recipient=${LINKEDIN_MEMBER_ID}&body=${encode(text)}`,
    copiesText: true,
  },
  {
    id: 'reddit',
    afterSend: 'Copied, and opening Reddit.',
    label: 'Reddit',
    handle: findSocial('reddit').handle,
    profileUrl: findSocial('reddit').href,
    chatUrl: text =>
      `https://www.reddit.com/message/compose/?to=${REDDIT_USERNAME}&subject=${encode('Hello from your site')}&message=${encode(text)}`,
    copiesText: true,
  },
];

export default channels;

export function findChannel(id: ChannelId): Channel {
  const channel = channels.find(item => item.id === id);
  // the list above is static, so a missing id is a typo in this file
  if (!channel) throw new Error(`Channel "${id}" is not in directMessages.ts`);
  return channel;
}

// one tap to a ready-made opener; the visitor can still edit it before sending
export const PRESETS = [
  { label: 'Work together', text: 'Hi Ujjwal, I’d like to work with you on a project.' },
  { label: 'Hiring', text: 'Hi Ujjwal, we’re hiring and I think you’d be a good fit.' },
  { label: 'A question', text: 'Hi Ujjwal, I have a question about one of your projects.' },
  { label: 'Say hi', text: 'Hi Ujjwal, just wanted to say hi.' },
];
