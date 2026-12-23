import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { id: 'trabajo', label: 'Trabajo' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'reconocimientos', label: 'Reconocimientos' },
  { id: 'proceso', label: 'Proceso' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? 'border-b border-navy-line bg-navy/90 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-18 items-center justify-between py-4">
        <a href="#inicio" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="font-display text-lg font-bold tracking-tight text-white">nabodev</span>
          <span className="h-2 w-2 bg-scarlet transition-transform group-hover:rotate-45" />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="text-sm text-muted transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contacto" className="hidden rounded-md border border-stone/40 px-4 py-2 text-sm text-ink transition-colors hover:border-scarlet hover:text-white md:inline-flex">
          Contacto
        </a>

        <button
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <ul className="container-x flex flex-col gap-1 pb-6 md:hidden">
          {[...LINKS, { id: 'contacto', label: 'Contacto' }].map((l) => (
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
