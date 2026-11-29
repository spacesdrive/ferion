import profile from '@/data/profile';

export interface ListLine {
  from: 'them' | 'me';
  text: string;
}

export interface ListMessageProps {
  line: ListLine;
  muted: string;
  time: string;
}

// one message the way LinkedIn and Reddit list them: avatar, name and time, then the text
export default function ListMessage({ line, muted, time }: ListMessageProps) {
  const isMe = line.from === 'me';
  return (
    <>
      {isMe ? (
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-black/10 text-xs font-semibold">You</span>
      ) : (
        <img src={profile.avatar} alt="" width="32" height="32" className="size-8 shrink-0 rounded-full object-cover" />
      )}
      <div className="flex min-w-0 flex-col">
        <span className="text-sm">
          <span className="font-semibold">{isMe ? 'You' : profile.name}</span>{' '}
          <span className="text-xs" style={{ color: muted }}>
            {time}
          </span>
        </span>
        <span className="break-words whitespace-pre-wrap">{line.text}</span>
      </div>
    </>
  );
}
