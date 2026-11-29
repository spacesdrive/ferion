import { Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FaInstagram, FaLinkedinIn, FaRedditAlien, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { findChannel, type ChannelId } from '@/data/directMessages';
import useHeroInView from '@/hooks/useHeroInView';
import { DM_OPEN_EVENT } from '@/lib/directMessage';
import DmThread from './DmThread';

const ICONS = {
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  x: FaXTwitter,
  reddit: FaRedditAlien,
  linkedin: FaLinkedinIn,
} satisfies Record<ChannelId, unknown>;

// the order the picker shows them in
const ORDER: ChannelId[] = ['instagram', 'whatsapp', 'x', 'reddit', 'linkedin'];

// a chat button in the corner: pick a platform, write or pick a message, and send it from that app
export default function DmLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const [channelId, setChannelId] = useState<ChannelId>('instagram');
  const launcherRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const channel = findChannel(channelId);
  // the button waits off screen beside the hero, so it never sits on top of the portrait
  const isHeroInView = useHeroInView();
  const isShown = isOpen || !isHeroInView;

  const open = (id?: ChannelId) => {
    if (id) setChannelId(id);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  // other parts of the page (the footer's Message me button) open it with openDirectMessage()
  useEffect(() => {
    const handleOpen = (event: Event) => open((event as CustomEvent<ChannelId | undefined>).detail);
    window.addEventListener(DM_OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(DM_OPEN_EVENT, handleOpen);
  }, []);

  // Escape closes; on phones the page behind stops scrolling while the full-screen chat is up
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => event.key === 'Escape' && close();
    document.addEventListener('keydown', handleKey);
    const isPhone = window.matchMedia('(max-width: 639px)').matches;
    if (isPhone) document.documentElement.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Message ${channel.label}`}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="fixed inset-0 z-[95] flex origin-bottom-right flex-col overflow-hidden bg-background sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[min(44rem,calc(100dvh-8rem))] sm:w-[25rem] sm:rounded-[6px] sm:shadow-[0_30px_80px_-20px_rgb(0_0_0/0.35),0_0_0_1px_rgb(0_0_0/0.06)]"
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-rule bg-background px-4 pt-[max(0.6rem,env(safe-area-inset-top))] pb-2.5">
              <div className="flex min-w-0 flex-col leading-tight">
                <span className="label text-[10px]">Message me on</span>
                <span className="truncate text-sm font-semibold">{channel.label}</span>
              </div>
              {/* one ink tile slides between the icons, so the choice reads at a glance */}
              <div role="tablist" aria-label="Platform" className="flex items-center gap-0.5">
                {ORDER.map(id => {
                  const Icon = ICONS[id];
                  const isActive = id === channelId;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={findChannel(id).label}
                      title={findChannel(id).label}
                      onClick={() => setChannelId(id)}
                      className={`relative grid size-9 place-items-center rounded-[3px] transition-colors duration-200 ${isActive ? 'text-background' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="dm-platform"
                          className="absolute inset-0 rounded-[3px] bg-foreground"
                          transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                        />
                      )}
                      <Icon className="relative size-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={channel.id}
                role="tabpanel"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.18 }}
                className="flex min-h-0 flex-1 flex-col"
              >
                <DmThread channel={channel} onClose={close} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={launcherRef}
        type="button"
        onClick={() => (isOpen ? close() : open())}
        aria-label={isOpen ? 'Close chat' : 'Message me'}
        aria-expanded={isOpen}
        inert={!isShown}
        initial={false}
        animate={isShown ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 24 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.94 }}
        className={`fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[96] grid size-14 place-items-center rounded-[4px] bg-foreground text-background shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_0_0_1px_rgb(255_255_255/0.1),0_18px_40px_-14px_rgb(0_0_0/0.55)] sm:right-6 sm:bottom-6 ${isOpen ? 'max-sm:hidden' : ''}`}
      >
        {/* both icons share one cell, so swapping them never changes the button's size */}
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={isOpen ? 'close' : 'send'}
            className="col-start-1 row-start-1 grid place-items-center"
            initial={{ opacity: 0, rotate: isOpen ? -90 : 90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: isOpen ? 90 : -90, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            {isOpen ? (
              <X className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Send className="size-[22px] -translate-x-px translate-y-px" strokeWidth={1.75} aria-hidden="true" />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </>
  );
}
