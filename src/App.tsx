import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Featured } from './components/Featured';
import { Work } from './components/Work';
import { About } from './components/About';
import { Recognition } from './components/Recognition';
import { Journal } from './components/Journal';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <>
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
    </>
  );
}
