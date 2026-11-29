import { UserRound, X } from 'lucide-react';
import type { Channel } from '@/data/directMessages';
import profile from '@/data/profile';
import DmAvatar from './DmAvatar';
import type { DmTheme } from './dmThemes';

export interface DmHeaderProps {
  channel: Channel;
  theme: DmTheme;
  onClose: () => void;
}

const ICON_BUTTON = 'grid size-9 place-items-center rounded-full transition-colors hover:bg-black/[0.06]';

// who you are writing to, drawn the way the chosen app draws a chat header
export default function DmHeader({ channel, theme, onClose }: DmHeaderProps) {
  const isTinted = Boolean(theme.header.color);

  return (
    <header className="flex shrink-0 items-center gap-3 py-2.5 pr-2 pl-4" style={theme.header}>
      <DmAvatar ring={theme.avatarRing} size={36} />
      <div className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="truncate text-[15px] font-semibold">{profile.name}</span>
        <span className="truncate text-xs" style={{ color: isTinted ? 'rgb(255 255 255 / 0.8)' : theme.muted }}>
          {channel.handle}
        </span>
      </div>
      <a
        href={channel.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`My ${channel.label} profile`}
        title="View profile"
        className={ICON_BUTTON}
      >
        <UserRound className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </a>
      <button type="button" onClick={onClose} aria-label="Close chat" className={ICON_BUTTON}>
        <X className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </header>
  );
}
