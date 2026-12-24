import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LANG_PATH, useContent } from '../content';

export const Navbar: React.FC = () => {
  const { lang, ui } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { id: 'work', label: ui.nav.work },
    { id: 'about', label: ui.nav.about },
    { id: 'awards', label: ui.nav.awards },
    { id: 'process', label: ui.nav.process },
  ];
  const otherLang = lang === 'es' ? 'en' : 'es';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const langLink = (
    <a
      href={LANG_PATH[otherLang]}
      hrefLang={otherLang}
      lang={otherLang}
      title={ui.switchLang.label}
      aria-label={ui.switchLang.label}
      className="font-mono text-xs tracking-wider text-muted transition-colors hover:text-white"
    >
      {ui.switchLang.short}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? 'border-b border-navy-line bg-navy/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-18 items-center justify-between py-4" aria-label="Principal">
        <a href="#top" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="font-display text-lg font-bold tracking-tight text-white">nabodev</span>
          <span className="h-2 w-2 bg-scarlet transition-transform group-hover:rotate-45" />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="text-sm text-muted transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 md:flex">
          {langLink}
          <a
            href="#contact"
            className="rounded-md border border-stone/40 px-4 py-2 text-sm text-ink transition-colors hover:border-scarlet hover:text-white"
          >
            {ui.nav.contact}
          </a>
        </div>

        <div className="flex items-center gap-5 md:hidden">
          {langLink}
          <button
            className="text-ink"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-x flex flex-col gap-1 pb-6 md:hidden">
          {[...links, { id: 'contact', label: ui.nav.contact }].map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block border-b border-navy-line py-3 font-display text-lg text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};
