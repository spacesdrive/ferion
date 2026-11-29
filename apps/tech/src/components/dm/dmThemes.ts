import type { CSSProperties } from 'react';
import type { ChannelId } from '@/data/directMessages';

// how each platform draws its chat, so the preview feels like the app the visitor is about to open
export interface DmTheme {
  // bubbles alternate sides; a list stacks every message under an avatar and a name, as LinkedIn and Reddit do
  layout: 'bubbles' | 'list';
  panel: CSSProperties;
  header: CSSProperties;
  muted: string;
  accent: string;
  avatarRing?: string;
  them: CSSProperties;
  me: CSSProperties;
  chip: CSSProperties;
  input: CSSProperties;
  placeholder: string;
  // Instagram sends with a blue word; the others with a round icon button
  send: 'word' | 'round';
}

const SYSTEM_FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const themes: Record<ChannelId, DmTheme> = {
  instagram: {
    layout: 'bubbles',
    panel: { background: '#ffffff', color: '#000000', fontFamily: SYSTEM_FONT },
    header: { borderBottom: '1px solid #dbdbdb' },
    muted: '#737373',
    accent: '#0095f6',
    avatarRing: 'linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)',
    them: { background: '#efefef', color: '#000000', borderRadius: 22 },
    me: { background: 'linear-gradient(135deg, #8a3ab9, #3797f0)', color: '#ffffff', borderRadius: 22 },
    chip: { background: '#ffffff', color: '#000000', border: '1px solid #dbdbdb', borderRadius: 999 },
    input: { background: '#ffffff', border: '1px solid #dbdbdb', borderRadius: 22 },
    placeholder: 'Message...',
    send: 'word',
  },
  whatsapp: {
    layout: 'bubbles',
    panel: {
      backgroundColor: '#efeae2',
      backgroundImage: 'radial-gradient(rgb(0 0 0 / 0.045) 1px, transparent 1.5px)',
      backgroundSize: '18px 18px',
      color: '#111b21',
      fontFamily: SYSTEM_FONT,
    },
    header: { background: '#008069', color: '#ffffff' },
    muted: '#667781',
    accent: '#00a884',
    them: { background: '#ffffff', color: '#111b21', borderRadius: '0 8px 8px 8px', boxShadow: '0 1px 0.5px rgb(11 20 26 / 0.13)' },
    me: { background: '#d9fdd3', color: '#111b21', borderRadius: '8px 0 8px 8px', boxShadow: '0 1px 0.5px rgb(11 20 26 / 0.13)' },
    chip: { background: '#ffffff', color: '#008069', borderRadius: 18, boxShadow: '0 1px 0.5px rgb(11 20 26 / 0.13)' },
    input: { background: '#ffffff', borderRadius: 24 },
    placeholder: 'Message',
    send: 'round',
  },
  x: {
    layout: 'bubbles',
    panel: { background: '#ffffff', color: '#0f1419', fontFamily: SYSTEM_FONT },
    header: { borderBottom: '1px solid #eff3f4' },
    muted: '#536471',
    accent: '#1d9bf0',
    them: { background: '#eff3f4', color: '#0f1419', borderRadius: '24px 24px 24px 4px' },
    me: { background: '#1d9bf0', color: '#ffffff', borderRadius: '24px 24px 4px 24px' },
    chip: { background: '#ffffff', color: '#0f1419', border: '1px solid #cfd9de', borderRadius: 999, fontWeight: 700 },
    input: { background: '#eff3f4', borderRadius: 16 },
    placeholder: 'Start a new message',
    send: 'round',
  },
  reddit: {
    layout: 'list',
    panel: { background: '#ffffff', color: '#0f1a1c', fontFamily: SYSTEM_FONT },
    header: { borderBottom: '1px solid #e5ebee' },
    muted: '#576f76',
    accent: '#d93900',
    them: { color: '#0f1a1c' },
    me: { color: '#0f1a1c' },
    chip: { background: '#eaedef', color: '#0f1a1c', borderRadius: 999, fontWeight: 600 },
    input: { background: '#ffffff', border: '1px solid #8ba2ad', borderRadius: 20 },
    placeholder: 'Message',
    send: 'round',
  },
  linkedin: {
    layout: 'list',
    panel: { background: '#ffffff', color: 'rgb(0 0 0 / 0.9)', fontFamily: SYSTEM_FONT },
    header: { borderBottom: '1px solid #e8e8e8' },
    muted: 'rgb(0 0 0 / 0.6)',
    accent: '#0a66c2',
    them: { color: 'rgb(0 0 0 / 0.9)' },
    me: { color: 'rgb(0 0 0 / 0.9)' },
    chip: { background: '#ffffff', color: '#0a66c2', border: '1px solid #0a66c2', borderRadius: 999, fontWeight: 600 },
    input: { background: '#f4f2ee', borderRadius: 8 },
    placeholder: 'Write a message...',
    send: 'round',
  },
};

export default themes;
