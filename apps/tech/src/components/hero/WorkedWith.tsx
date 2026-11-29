import experience from '@/data/experience';

// the companies from the Experience section, as a quiet strip of logos and names
export default function WorkedWith() {
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="label">Worked with</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {experience.map(item => (
          <li key={item.company}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-lg font-semibold tracking-[-0.02em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <img
                src={item.logo}
                alt=""
                width="28"
                height="28"
                loading="lazy"
                decoding="async"
                className="mono-img size-7 rounded-sm object-contain"
              />
              {item.company}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
