import type { CSSProperties } from 'react';

// how long a line takes to stream in, so the next step can wait for it
export const streamDuration = (text: string) => text.split(' ').length * 38 + 450;

export interface StreamTextProps {
  text: string;
}

// a reply that arrives word by word, each word sharpening out of a soft blur
export default function StreamText({ text }: StreamTextProps) {
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index} className="stream-word" style={{ '--word': index } as CSSProperties}>
            {word}
            {index < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </>
  );
}
