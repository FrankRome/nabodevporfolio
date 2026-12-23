import React from 'react';
import { JOURNAL } from '../data/portfolioData';
import { Reveal, SectionHeader } from './ui';

const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const formatDate = (d: string) => {
  const [y, m] = d.split('-');
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
};

export const Journal: React.FC = () => (
  <section id="proceso" className="border-t border-navy-line bg-navy-deep py-24 md:py-32">
    <div className="container-x">
      <SectionHeader
        index="04"
        eyebrow="Proceso"
        title="Detrás de cámaras."
        description="Bocetos, jams, eventos y colaboraciones: el recorrido detrás de los juegos."
      />

      <ol className="relative border-l border-navy-line md:ml-32">
        {JOURNAL.map((e) => (
          <li key={e.id} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
            <span className="absolute top-1.5 -left-[5px] h-[9px] w-[9px] bg-scarlet" />
            <time className="mb-3 block font-mono text-xs uppercase tracking-wider text-stone md:absolute md:top-0.5 md:-left-32 md:mb-0 md:w-24 md:text-right">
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
                    referrerPolicy="no-referrer"
                    loading="lazy"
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
