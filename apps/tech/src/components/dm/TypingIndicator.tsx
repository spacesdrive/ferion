export interface TypingIndicatorProps {
  muted: string;
  accent: string;
}

// the status line AI apps show while a reply is on its way: a turning spark and a shimmering label
export default function TypingIndicator({ muted, accent }: TypingIndicatorProps) {
  return (
    <li role="status" className="flex items-center gap-2 py-1.5 text-[13px] font-medium" style={{ color: muted }}>
      <svg viewBox="0 0 24 24" className="writing-spark size-4 shrink-0" style={{ color: accent }} aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2C12.6 7.4 14.6 9.4 22 12C14.6 14.6 12.6 16.6 12 22C11.4 16.6 9.4 14.6 2 12C9.4 9.4 11.4 7.4 12 2Z"
        />
      </svg>
      <span className="shimmer-text">Ujjwal is writing</span>
    </li>
  );
}
