import { ArrowUp, Send } from 'lucide-react';
import { useRef, type KeyboardEvent, type RefObject } from 'react';
import type { Channel } from '@/data/directMessages';
import profile from '@/data/profile';
import type { DmTheme } from './dmThemes';

export interface DmComposerProps {
  channel: Channel;
  theme: DmTheme;
  draft: string;
  inputRef: RefObject<HTMLTextAreaElement | null>;
  onDraftChange: (text: string) => void;
  onSend: () => void;
}

// the message box; Send is a real link, so the new tab opens as the visitor's own click in every browser
export default function DmComposer({ channel, theme, draft, inputRef, onDraftChange, onSend }: DmComposerProps) {
  const sendRef = useRef<HTMLAnchorElement>(null);
  const message = draft.trim();

  // Enter sends, Shift and Enter adds a line, as in the apps
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    sendRef.current?.click();
  };

  return (
    <div className="shrink-0 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-end gap-2 py-1 pr-1 pl-4" style={theme.input}>
        <label htmlFor="dm-draft" className="sr-only">
          Your message to {profile.name} on {channel.label}
        </label>
        <textarea
          id="dm-draft"
          ref={inputRef}
          rows={1}
          value={draft}
          onChange={event => onDraftChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={theme.placeholder}
          className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2.5 text-base leading-snug outline-none [field-sizing:content] placeholder:opacity-55"
        />
        <a
          ref={sendRef}
          href={message ? channel.chatUrl(message) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSend}
          aria-disabled={!message}
          aria-label={`Send on ${channel.label}`}
          className={`mb-0.5 shrink-0 transition-opacity duration-200 ${message ? '' : 'pointer-events-none opacity-35'}`}
        >
          {theme.send === 'word' ? (
            <span className="block px-2.5 py-2 text-[15px] font-semibold" style={{ color: theme.accent }}>
              Send
            </span>
          ) : (
            <span className="grid size-9 place-items-center rounded-full text-white" style={{ background: theme.accent }}>
              {channel.id === 'whatsapp' ? (
                <Send className="size-4" aria-hidden="true" />
              ) : (
                <ArrowUp className="size-4" strokeWidth={2.25} aria-hidden="true" />
              )}
            </span>
          )}
        </a>
      </div>
    </div>
  );
}
