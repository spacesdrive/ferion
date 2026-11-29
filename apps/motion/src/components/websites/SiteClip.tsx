import { useEffect, useRef } from 'react';

export interface SiteClipProps {
  // the clip's path without its extension: <base>.mp4 and its still, <base>.webp, sit side by side
  base: string;
  name: string;
  imagePosition?: string;
}

// a silent loop of a site's hero, played only while it is on screen; with reduced motion it stays a still
export default function SiteClip({ base, name, imagePosition = '50% 0%' }: SiteClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      poster={`${base}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`The top of the ${name} website, scrolling`}
      className="absolute inset-0 size-full object-cover"
      style={{ objectPosition: imagePosition }}
    >
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  );
}
