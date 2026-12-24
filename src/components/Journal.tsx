import React from 'react';
import { useContent } from '../content';
import { Reveal, SectionHeader } from './ui';

export const Journal: React.FC = () => {
  const { journal, ui } = useContent();
  const formatDate = (d: string) => {
    const [y, m] = d.split('-');
    return m ? `${ui.journal.months[Number(m) - 1]} ${y}` : y;
  };

  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-navy-line bg-navy-deep py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="process-title"
          index="04"
          eyebrow={ui.journal.eyebrow}
          title={ui.journal.title}
          description={ui.journal.description}
        />

        <ol className="relative border-l border-navy-line md:ml-32">
          {journal.map((e) => (
            <li key={e.id} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
              <span className="absolute top-1.5 -left-[5px] h-[9px] w-[9px] bg-scarlet" />
              <time
                dateTime={e.date}
                className="mb-3 block font-mono text-xs uppercase tracking-wider text-stone md:absolute md:top-0.5 md:-left-32 md:mb-0 md:w-24 md:text-right"
              >
                {formatDate(e.date)}
              </time>
              <Reveal>
                <div className="grid gap-6 sm:grid-cols-[1fr_220px] sm:items-start">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">{e.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted">{e.description}</p>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-navy-line bg-navy">
                    <img
                      src={e.imageUrl}
                      alt={e.title}
                      width={600}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
