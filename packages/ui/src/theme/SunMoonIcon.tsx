import { useId } from 'react';

export interface SunMoonIconProps {
  isDark: boolean;
  className?: string;
}

const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
// eight rays around the sun, each a short line pointing out from the centre
const RAYS = Array.from({ length: 8 }, (_, index) => (index * Math.PI) / 4);

// one drawing for both themes: in dark the rays fold away and a shadow slides across the sun to carve a crescent
export default function SunMoonIcon({ isDark, className }: SunMoonIconProps) {
  const maskId = `sun-moon-${useId().replace(/:/g, '')}`;
  const spin = { transformBox: 'fill-box', transformOrigin: 'center' } as const;

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <mask id={maskId}>
        <rect width="24" height="24" fill="white" />
        <circle
          r="6"
          fill="black"
          style={{ transform: `translate(${isDark ? 17 : 27}px, ${isDark ? 7 : 1}px)`, transition: `transform 0.5s ${EASE}` }}
        />
      </mask>

      <circle
        cx="12"
        cy="12"
        r="8"
        fill="currentColor"
        mask={`url(#${maskId})`}
        style={{ ...spin, transform: `scale(${isDark ? 1 : 0.56})`, transition: `transform 0.5s ${EASE}` }}
      />

      <g
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        style={{
          ...spin,
          opacity: isDark ? 0 : 1,
          transform: `rotate(${isDark ? -90 : 0}deg) scale(${isDark ? 0.4 : 1})`,
          transition: `transform 0.5s ${EASE}, opacity 0.3s ease-out`,
        }}
      >
        {RAYS.map(angle => (
          <line
            key={angle}
            x1={12 + Math.cos(angle) * 7.5}
            y1={12 + Math.sin(angle) * 7.5}
            x2={12 + Math.cos(angle) * 9.75}
            y2={12 + Math.sin(angle) * 9.75}
          />
        ))}
      </g>
    </svg>
  );
}
