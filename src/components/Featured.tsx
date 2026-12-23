import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { FEATURED } from '../data/portfolioData';
import { Reveal } from './ui';

export const Featured: React.FC = () => (
  <section id="destacado" className="bg-navy-deep py-24 md:py-32">
    <div className="container-x">
      <Reveal>
        <div className="grid overflow-hidden rounded-2xl border border-navy-line bg-navy lg:grid-cols-2">
          <div className="relative min-h-[300px] overflow-hidden bg-navy-raised">
            <img
              src={FEATURED.imageUrl}
              alt={`Captura de ${FEATURED.title}`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/30" />
            <span className="absolute top-5 left-5 rounded-md bg-scarlet px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
              En desarrollo
            </span>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-14">
            <span className="eyebrow">Proyecto destacado</span>
            <h2 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
              {FEATURED.title}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="tag">{FEATURED.platform}</span>
              <span className="tag">{FEATURED.genre}</span>
              <span className="tag">{FEATURED.status}</span>
            </div>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">{FEATURED.description}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={FEATURED.demoUrl} target="_blank" rel="noreferrer" className="btn-primary">
                <Play size={15} /> Jugar demo
              </a>
              <a href={FEATURED.itchUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                Ver en itch.io <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
