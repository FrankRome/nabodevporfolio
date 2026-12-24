import React from 'react';
import { useContent } from '../content';
import { Reveal, SectionHeader } from './ui';

export const Recognition: React.FC = () => {
  const { awards, ui } = useContent();
  return (
    <section id="awards" aria-labelledby="awards-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="awards-title"
          index="03"
          eyebrow={ui.awards.eyebrow}
          title={ui.awards.title}
          description={ui.awards.description}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-line bg-navy-raised/40 transition-colors hover:border-stone/50">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-deep">
                  <img
                    src={a.imageUrl}
                    alt={`${a.title} — ${a.organization}`}
                    width={1000}
                    height={625}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${
                      a.imageContain
                        ? 'bg-[radial-gradient(circle_at_center,rgba(99,156,197,0.25),transparent_70%)] object-contain p-6 [image-rendering:pixelated]'
                        : 'object-cover'
                    }`}
                  />
                  <span className="absolute top-4 left-4 rounded-md bg-navy/85 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur">
                    {a.year}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                    <span className={`h-1.5 w-1.5 ${a.kind === 'award' ? 'bg-scarlet' : 'bg-stone'}`} />
                    <span className="text-stone">{ui.awards.kinds[a.kind]}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">{a.title}</h3>
                  <p className="mt-1 text-sm text-stone-light">{a.organization}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{a.description}</p>
                  <p className="mt-auto pt-6 text-xs text-muted">
                    {ui.awards.project}: <span className="text-ink">{a.project}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
