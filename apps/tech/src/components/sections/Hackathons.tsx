import { useState } from 'react';
import HackathonItem from '@/components/achievements/HackathonItem';
import PhotoLightbox, { type LightboxPhoto } from '@/components/achievements/PhotoLightbox';
import Section from '@/components/layout/Section';
import SectionHeading from '@/components/layout/SectionHeading';
import hackathons, { type Hackathon } from '@/data/hackathons';

export default function Hackathons() {
  const [photo, setPhoto] = useState<LightboxPhoto | null>(null);

  const handleOpenPhoto = (item: Hackathon) =>
    setPhoto({ src: item.photo, caption: `${item.event} ${item.year} · ${item.result} · ${item.project}` });

  return (
    <Section id="hackathons">
      <SectionHeading
        id="hackathons"
        index="03"
        label="Hackathons"
        intro="Placements and mentions from hackathons and pitch competitions across 2025 and 2026."
      >
        Built under pressure
      </SectionHeading>

      <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
        {hackathons.map(item => (
          <HackathonItem key={`${item.event}-${item.year}`} item={item} onOpenPhoto={handleOpenPhoto} />
        ))}
      </ol>

      <PhotoLightbox photo={photo} onClose={() => setPhoto(null)} />
    </Section>
  );
}
