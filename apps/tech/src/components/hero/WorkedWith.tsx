import experience from '@/data/experience';

// the companies from the Experience section, as a quiet row of logos
export default function WorkedWith() {
  return (
    <div className="flex flex-col gap-4">
      <p className="label">Worked with</p>
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
        {experience.map(item => (
          <li key={item.company}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[15px] font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <img
                src={item.logo}
                alt=""
                width="24"
                height="24"
                loading="lazy"
                decoding="async"
                className="mono-img size-6 rounded-sm object-contain"
              />
              {item.company}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
