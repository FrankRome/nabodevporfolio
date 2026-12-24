import React from 'react';
import { useContent } from '../content';
import { Reveal, SectionHeader } from './ui';

export const About: React.FC = () => {
  const { profile, capabilities, stack, ui } = useContent();
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-navy-line bg-navy-deep py-24 md:py-32">
      <div className="container-x">
        <SectionHeader id="about-title" index="02" eyebrow={ui.about.eyebrow} title={ui.about.title} />

        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-10 divide-y divide-navy-line border-y border-navy-line">
              {profile.facts.map((f) => (
                <div key={f.label} className="grid grid-cols-3 gap-4 py-4">
                  <dt className="font-mono text-xs uppercase tracking-wider text-stone">{f.label}</dt>
                  <dd className="col-span-2 text-sm text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-2xl border border-navy-line bg-navy-line sm:grid-cols-2">
              {capabilities.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.05} className="bg-navy-deep">
                  <div className="h-full p-7 transition-colors hover:bg-navy">
                    <span className="font-mono text-xs text-scarlet" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-white">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
                      {c.tags.map((t) => (
                        <li key={t} className="text-xs text-stone-light">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="mt-20">
          <h3 className="eyebrow mb-8">{ui.about.stack}</h3>
          <div className="grid gap-10 md:grid-cols-3">
            {stack.map((g) => (
              <div key={g.label}>
                <h4 className="mb-3 font-display text-sm font-semibold text-white">{g.label}</h4>
                <ul className="divide-y divide-navy-line border-t border-navy-line">
                  {g.items.map((it) => (
                    <li key={it.name} className="flex items-center justify-between py-3 text-sm">
                      <span className="text-ink">{it.name}</span>
                      <span className={`font-mono text-[11px] uppercase tracking-wider ${it.top ? 'text-scarlet' : 'text-muted'}`}>
                        {it.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
