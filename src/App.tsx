import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import type { Lang } from './types';
import { ContentProvider } from './content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Featured } from './components/Featured';
import { Work } from './components/Work';
import { About } from './components/About';
import { Recognition } from './components/Recognition';
import { Journal } from './components/Journal';
import { Contact } from './components/Contact';

export default function App({ lang }: { lang: Lang }) {
  return (
    <ContentProvider lang={lang}>
      <Navbar />
      <main>
        <Hero />
        <Featured />
        <Work />
        <About />
        <Recognition />
        <Journal />
      </main>
      <Contact />
      <Analytics />
    </ContentProvider>
  );
}
