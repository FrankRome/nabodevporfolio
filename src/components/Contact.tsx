import React from 'react';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { useContent } from '../content';
import { Reveal } from './ui';

export const Contact: React.FC = () => {
  const { profile, socials, ui } = useContent();
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-navy-line">
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[480px] w-[480px] rounded-full bg-stone/10 blur-[120px]" />

      <div className="container-x relative py-24 md:py-32">
        <Reveal>
          <p className="eyebrow">{ui.contact.eyebrow}</p>
          <h2 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl">
            {ui.contact.title}
            <span className="text-scarlet">?</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">{ui.contact.text}</p>
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="btn-primary mt-10 max-w-full">
              <Mail size={16} className="shrink-0" />
              <span className="min-w-0 break-all">
                {ui.contact.email}: {profile.email}
              </span>
            </a>
          )}
        </Reveal>

        <Reveal className="mt-14">
          <ul className="grid border-t border-navy-line sm:grid-cols-2 lg:grid-cols-3">
            {socials.map((s) => (
              <li key={s.name} className="border-b border-navy-line">
                <a
                  href={s.url}
                  target="_blank"
                  rel="me noopener"
                  className="group flex items-center justify-between py-6 pr-2 sm:pr-8"
                >
                  <span>
                    <span className="block font-display text-xl text-white">{s.name}</span>
                    <span className="mt-1 block font-mono text-xs text-stone">{s.handle}</span>
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-scarlet"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="border-t border-navy-line">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-8 text-xs text-muted sm:flex-row sm:items-center">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.fullName} — {profile.alias} · {profile.studio}. {profile.location}.
          </p>
          <a href="#top" className="inline-flex items-center gap-2 hover:text-white">
            {ui.contact.backToTop} <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};
