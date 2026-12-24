import React, { useState } from 'react';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { fmt, useContent } from '../content';
import { Reveal, SectionHeader } from './ui';
import { VideoModal } from './VideoModal';

export const Work: React.FC = () => {
  const { projects, ui } = useContent();
  const [video, setVideo] = useState<{ url: string; title: string } | null>(null);

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHeader
          id="work-title"
          index="01"
          eyebrow={ui.work.eyebrow}
          title={ui.work.title}
          description={ui.work.description}
          aside={
            <a
              href="https://nabo-games.itch.io/"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-2 text-sm text-stone-light hover:text-white"
            >
              {ui.work.catalog}
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          }
        />

        <div className="flex flex-col gap-8">
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <article className="group grid overflow-hidden rounded-2xl border border-navy-line bg-navy-raised/40 transition-colors hover:border-stone/50 md:grid-cols-12">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener"
                  className={`relative block aspect-[16/10] overflow-hidden bg-navy-deep md:col-span-7 md:aspect-auto md:min-h-[340px] ${
                    i % 2 === 1 ? 'md:order-2' : ''
                  }`}
                  aria-label={fmt(ui.work.openOnItch, { title: p.title })}
                >
                  <img
                    src={p.imageUrl}
                    alt={fmt(ui.screenshotOf, { title: p.title })}
                    width={1024}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] [image-rendering:pixelated]"
                  />
                </a>

                <div className="flex flex-col p-8 md:col-span-5 md:p-10">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-scarlet">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-muted">{p.genre}</span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-stone">{p.role}</p>
                  <p className="mt-5 leading-relaxed text-muted">{p.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-8">
                    <a href={p.link} target="_blank" rel="noopener" className="btn-ghost px-4 py-2.5">
                      {ui.work.play} <ArrowUpRight size={15} />
                    </a>
                    {p.trailerUrl && (
                      <button
                        onClick={() => setVideo({ url: p.trailerUrl!, title: p.title })}
                        className="btn px-4 py-2.5 text-stone-light hover:text-white"
                      >
                        <PlayCircle size={16} className="text-scarlet" /> {ui.work.trailer}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <VideoModal url={video?.url ?? null} title={video?.title} onClose={() => setVideo(null)} />
    </section>
  );
};
