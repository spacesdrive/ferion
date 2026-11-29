import { ArrowUp, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { PRESETS, type Channel } from '@/data/directMessages';
import profile from '@/data/profile';
import copyText from '@/lib/copyText';
import DmAvatar from './DmAvatar';
import themes from './dmThemes';
import ListMessage from './ListMessage';
import TypingIndicator from './TypingIndicator';

interface Line {
  id: number;
  from: 'them' | 'me';
  text: string;
}

const GREETING = ['Hey, thanks for stopping by.', 'Pick a message below or write your own, then hit send.'];
const TYPING_MS = 800;
const timeFormat = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' });

export interface DmThreadProps {
  channel: Channel;
  onClose: () => void;
}

// a chat with me drawn the way the chosen platform draws it; Send hands the message over to the real app
export default function DmThread({ channel, onClose }: DmThreadProps) {
  const theme = themes[channel.id];
  const [lines, setLines] = useState<Line[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  const sendRef = useRef<HTMLAnchorElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [now] = useState(() => timeFormat.format(new Date()));

  // the greeting types itself out, one bubble at a time
  useEffect(() => {
    const timers = GREETING.map((text, index) =>
      window.setTimeout(
        () => {
          setLines(current => [...current, { id: index, from: 'them', text }]);
          setIsTyping(index < GREETING.length - 1);
        },
        TYPING_MS * (index + 1),
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [lines, isTyping, status]);

  const message = draft.trim();
  const chatUrl = channel.chatUrl(message);

  // runs inside the click, so the copy and the new tab both count as the visitor's own action
  const handleSend = () => {
    if (!message) return;
    if (channel.copiesText) copyText(message);
    setLines(current => [...current, { id: current.length + 10, from: 'me', text: message }]);
    setStatus(channel.afterSend);
    setDraft('');
  };

  // Enter sends, Shift and Enter adds a line, as in the apps
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    sendRef.current?.click();
  };

  const pickPreset = (text: string) => {
    setDraft(text);
    inputRef.current?.focus();
  };

  const isList = theme.layout === 'list';

  return (
    <div className="flex min-h-0 flex-1 flex-col text-[15px] leading-snug" style={theme.panel}>
      <header className="flex shrink-0 items-center gap-3 px-4 py-3" style={theme.header}>
        <DmAvatar ring={theme.avatarRing} size={40} />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-semibold">{profile.name}</span>
          <span
            className="truncate text-[13px]"
            style={{ color: theme.header.color ? 'rgb(255 255 255 / 0.8)' : theme.muted }}
          >
            {channel.handle}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="grid size-9 place-items-center rounded-full transition-opacity hover:opacity-70"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-5 pb-3" aria-live="polite">
        <div className="mb-6 flex flex-col items-center gap-1 text-center">
          <DmAvatar ring={theme.avatarRing} size={84} />
          <span className="mt-2 text-lg font-semibold">{profile.name}</span>
          <span className="text-[13px]" style={{ color: theme.muted }}>
            {channel.handle} · {channel.label}
          </span>
          <a
            href={channel.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-lg px-4 py-1.5 text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: 'rgb(0 0 0 / 0.06)' }}
          >
            View profile
          </a>
        </div>

        <p className="mb-3 text-center text-xs" style={{ color: theme.muted }}>
          Today {now}
        </p>

        <ul className="flex flex-col gap-1.5">
          <AnimatePresence initial={false}>
            {lines.map(line => (
              <motion.li
                key={line.id}
                layout
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={isList ? 'flex gap-2.5 py-1' : `flex ${line.from === 'me' ? 'justify-end' : 'justify-start'}`}
              >
                {isList ? (
                  <ListMessage line={line} muted={theme.muted} time={now} />
                ) : (
                  <span className="max-w-[78%] px-3.5 py-2 break-words whitespace-pre-wrap" style={line.from === 'me' ? theme.me : theme.them}>
                    {line.text}
                  </span>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
          {isTyping && <TypingIndicator style={isList ? {} : theme.them} muted={theme.muted} />}
        </ul>
        {status && (
          <p className="mt-2 text-right text-xs" style={{ color: theme.muted }}>
            {status}
          </p>
        )}
        <div ref={endRef} />
      </div>

      {!isTyping && (
        <div className="flex shrink-0 gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]" role="group" aria-label="Ready-made messages">
          {PRESETS.map(preset => (
            <button
              key={preset.label}
              type="button"
              onClick={() => pickPreset(preset.text)}
              className="shrink-0 px-3.5 py-1.5 text-sm whitespace-nowrap transition-opacity hover:opacity-80"
              style={theme.chip}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}

      <div className="shrink-0 px-3 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-2 py-1.5 pr-1.5 pl-4" style={theme.input}>
          <label htmlFor="dm-draft" className="sr-only">
            Your message to {profile.name} on {channel.label}
          </label>
          <textarea
            id="dm-draft"
            ref={inputRef}
            rows={1}
            value={draft}
            onChange={event => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={theme.placeholder}
            className="max-h-28 min-h-9 flex-1 resize-none bg-transparent py-2 text-base leading-snug outline-none [field-sizing:content] placeholder:opacity-60"
          />
          <a
            ref={sendRef}
            href={message ? chatUrl : undefined}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSend}
            aria-disabled={!message}
            aria-label={`Send on ${channel.label}`}
            className={`shrink-0 transition-opacity ${message ? '' : 'pointer-events-none opacity-40'}`}
          >
            {theme.send === 'word' ? (
              <span className="block px-2 py-2 font-semibold" style={{ color: theme.accent }}>
                Send
              </span>
            ) : (
              <span className="grid size-9 place-items-center rounded-full text-white" style={{ background: theme.accent }}>
                {channel.id === 'whatsapp' ? <Send className="size-4" aria-hidden="true" /> : <ArrowUp className="size-4" aria-hidden="true" />}
              </span>
            )}
          </a>
        </div>
      </div>
    </div>
  );
}
