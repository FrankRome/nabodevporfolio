import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { fmt, useContent } from '../content';
import { Reveal } from './ui';

export const Featured: React.FC = () => {
  const { featured, ui } = useContent();
  return (
    <section id="featured" aria-labelledby="featured-title" className="bg-navy-deep py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <article className="grid overflow-hidden rounded-2xl border border-navy-line bg-navy lg:grid-cols-2">
            <div className="relative min-h-[300px] overflow-hidden bg-navy-raised">
              <img
                src={featured.imageUrl}
                alt={fmt(ui.screenshotOf, { title: featured.title })}
                width={1260}
                height={1000}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/30" />
              <span className="absolute top-5 left-5 rounded-md bg-scarlet px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
                {ui.featured.badge}
              </span>
            </div>

            <div className="flex flex-col justify-center p-8 md:p-14">
              <p className="eyebrow">{ui.featured.eyebrow}</p>
              <h2 id="featured-title" className="mt-6 font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
                {featured.title}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                <li className="tag">{featured.platform}</li>
                <li className="tag">{featured.genre}</li>
                <li className="tag">{featured.status}</li>
              </ul>
              <p className="mt-6 max-w-lg leading-relaxed text-muted">{featured.description}</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href={featured.demoUrl} target="_blank" rel="noopener" className="btn-primary">
                  <Play size={15} /> {ui.featured.playDemo}
                </a>
                <a href={featured.itchUrl} target="_blank" rel="noopener" className="btn-ghost">
                  {ui.featured.viewItch} <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
};
