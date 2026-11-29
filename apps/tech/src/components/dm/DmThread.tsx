import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PRESETS, type Channel } from '@/data/directMessages';
import copyText from '@/lib/copyText';
import useGreeting from '@/hooks/useGreeting';
import DmComposer from './DmComposer';
import DmHeader from './DmHeader';
import themes from './dmThemes';
import ListMessage from './ListMessage';
import StreamText from './StreamText';
import TypingIndicator from './TypingIndicator';

const GREETING = ['Hey, thanks for stopping by.', 'Pick a message below or write your own, then hit send.'];
const timeFormat = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' });
const EASE = [0.16, 1, 0.3, 1] as const;

export interface DmThreadProps {
  channel: Channel;
  onClose: () => void;
}

// a chat with me drawn the way the chosen app draws it; Send hands the message over to the real app
export default function DmThread({ channel, onClose }: DmThreadProps) {
  const theme = themes[channel.id];
  const isList = theme.layout === 'list';
  const { shown, isWriting, isSettled } = useGreeting(GREETING);
  const [sent, setSent] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [status, setStatus] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const [now] = useState(() => timeFormat.format(new Date()));

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [shown.length, isWriting, isSettled, sent.length, status]);

  // runs inside the click, so the copy and the new tab both count as the visitor's own action
  const handleSend = () => {
    const message = draft.trim();
    if (!message) return;
    if (channel.copiesText) copyText(message);
    // clearing the box empties the Send link's address, so wait until the browser has followed it
    window.setTimeout(() => {
      setSent(current => [...current, message]);
      setStatus(channel.afterSend);
      setDraft('');
    }, 0);
  };

  const pickPreset = (text: string) => {
    setDraft(text);
    inputRef.current?.focus();
  };

  const bubble = (from: 'them' | 'me') => (from === 'me' ? theme.me : theme.them);

  return (
    <div className="flex min-h-0 flex-1 flex-col text-[15px] leading-snug" style={theme.panel}>
      <DmHeader channel={channel} theme={theme} onClose={onClose} />

      <div
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 pt-4 pb-2 [--scroll-thumb:rgb(0_0_0/0.22)] [--scroll-thumb-hover:rgb(0_0_0/0.42)]"
        aria-live="polite"
      >
        <p className="mb-4 text-center text-[11px] font-medium tracking-wide uppercase" style={{ color: theme.muted }}>
          Today {now}
        </p>

        <ul className="mt-auto flex flex-col gap-1.5">
          {shown.map((text, index) => (
            <li key={`them-${index}`} className={isList ? 'flex gap-2.5 py-1' : 'flex justify-start'}>
              {isList ? (
                <ListMessage line={{ from: 'them', text }} muted={theme.muted} time={now} stream />
              ) : (
                <span className="max-w-[82%] px-3.5 py-2 break-words" style={bubble('them')}>
                  <StreamText text={text} />
                </span>
              )}
            </li>
          ))}
          {isWriting && <TypingIndicator muted={theme.muted} accent={theme.accent} />}
          {sent.map((text, index) => (
            <motion.li
              key={`me-${index}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              className={isList ? 'flex gap-2.5 py-1' : 'flex justify-end'}
            >
              {isList ? (
                <ListMessage line={{ from: 'me', text }} muted={theme.muted} time={now} />
              ) : (
                <span className="max-w-[82%] px-3.5 py-2 break-words whitespace-pre-wrap" style={bubble('me')}>
                  {text}
                </span>
              )}
            </motion.li>
          ))}
        </ul>

        {isSettled && sent.length === 0 && (
          <div role="group" aria-label="Ready-made messages" className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((preset, index) => (
              <motion.button
                key={preset.label}
                type="button"
                onClick={() => pickPreset(preset.text)}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: index * 0.05 }}
                className="px-3.5 py-1.5 text-sm transition-opacity hover:opacity-75"
                style={theme.chip}
              >
                {preset.label}
              </motion.button>
            ))}
          </div>
        )}

        {status && (
          <p className="mt-2 text-right text-xs" style={{ color: theme.muted }}>
            {status}
          </p>
        )}
        <div ref={endRef} />
      </div>

      <DmComposer
        channel={channel}
        theme={theme}
        draft={draft}
        inputRef={inputRef}
        onDraftChange={setDraft}
        onSend={handleSend}
      />
    </div>
  );
}
