import type { Content } from '../types';
import { es } from './es';

/** Aplica traducciones por id sobre los datos en español (enlaces e imágenes se comparten). */
function translate<T extends { id: string }>(items: T[], tr: Record<string, Partial<T>>): T[] {
  return items.map((it) => ({ ...it, ...tr[it.id] }));
}

export const en: Content = {
  lang: 'en',
  seo: {
    title: 'Fran Romero — Indie Game Developer · Nabodev',
    description:
      'Portfolio of Fran Romero (Nabodev), an indie game developer from Nayarit, Mexico. Programming, game design, pixel art and music for 2D games. Knock Time for GBA and award-winning game jam projects.',
    ogDescription: 'Games, awards and creative process of an indie 2D game developer.',
    locale: 'en_US',
  },
  ui: {
    nav: {
      work: 'Work',
      about: 'About',
      awards: 'Recognition',
      process: 'Process',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      ctaWork: 'View projects',
      ctaContact: "Let's talk",
      photoAlt: 'Fran Romero, game developer',
      disciplines: 'Design · Code · Music',
    },
    featured: {
      badge: 'In development',
      eyebrow: 'Featured project',
      playDemo: 'Play demo',
      viewItch: 'View on itch.io',
    },
    work: {
      eyebrow: 'Selected work',
      title: "Games I've made or contributed to.",
      description: 'Short, polished projects built with care for game feel, art and sound.',
      catalog: 'Full catalog on itch.io',
      play: 'Play',
      trailer: 'Watch trailer',
      openOnItch: 'Open {title} on itch.io',
    },
    about: {
      eyebrow: 'About',
      title: 'A developer who covers the whole game cycle.',
      stack: 'Tech stack',
    },
    awards: {
      eyebrow: 'Recognition',
      title: 'Awards and talks.',
      description: "Game jam results and places where I've shared my process with the community.",
      project: 'Project',
      kinds: { award: 'Award', talk: 'Talk' },
    },
    journal: {
      eyebrow: 'Process',
      title: 'Behind the scenes.',
      description: 'Sketches, jams, events and collaborations: the path behind the games.',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Have a project in mind',
      text: 'Open to collaborations, game jams, game music and new opportunities. Reach out on any of these channels.',
      email: 'Email me',
      backToTop: 'Back to top',
    },
    video: { trailer: 'Trailer', close: 'Close' },
    screenshotOf: '{title} screenshot',
    switchLang: { label: 'Leer en español', short: 'ES' },
  },
  profile: {
    ...es.profile,
    location: 'Nayarit, Mexico',
    headline: 'I design, code and score 2D video games.',
    intro:
      'Indie game developer from Nayarit, Mexico. I work end to end: programming, mechanics design, pixel art and music composition.',
    bio: [
      'I love programming, designing games, composing music and bringing worlds to life with pixel art and a retro atmosphere.',
      "I've taken part in national and international game jams and shared my experience in talks about indie development.",
    ],
    facts: [
      { label: 'Languages', value: 'JavaScript, TypeScript, C#, Python' },
      { label: 'Engines', value: 'GameMaker Studio 2, Unity, Godot' },
      { label: 'Music', value: 'Production and composition for games' },
    ],
    stats: [
      { value: '2019', label: 'First game jam' },
      { value: '3', label: 'Game jam awards' },
      { value: '1', label: 'Conference talk' },
    ],
  },
  featured: {
    ...es.featured,
    status: 'Demo available',
    description:
      "A beat 'em up for the Game Boy Advance set in Latin America. Play as a boxer willing to do whatever it takes to rescue his brother from a corrupt police force.",
  },
  projects: translate(es.projects, {
    'loop-cat': {
      genre: 'Arcade · Reflexes',
      role: 'Programming, art and design',
      description:
        'Control Loop Cat as it spins around the center of the dungeon. Use your reflexes to dodge obstacles and enemies in your way.',
      tags: ['GameMaker', 'Programming', 'Art', 'Design'],
    },
    '999-laugh-souls': {
      genre: 'Roguelike · Survival',
      role: 'Programming · Global Game Jam',
      description:
        'A 2D survival roguelike with absurd animations and lots of clowns. Voted Community Best Game at Global Game Jam 2024.',
      tags: ['GameMaker', 'Programming', 'Game Jam'],
    },
    ghostle: {
      genre: 'Puzzle · Exploration',
      role: 'Art, sound and music',
      description: 'Explore a haunted house: use your flashlight to reveal ghosts and solve puzzles.',
      tags: ['Art', 'Sound', 'Music'],
    },
  }),
  awards: translate(es.awards, {
    'gbajam-2026': {
      title: '#10 · GBA Jam 2026',
      description: "Knock Time, our beat 'em up for the Game Boy Advance, placed 10th at GBA Jam 2026.",
    },
    'ggj-2024': {
      title: 'Community Best Game',
      organization: 'Global Game Jam · Tepic, Nayarit site',
      description: 'Our project was voted best game by the community at the Tepic site of Global Game Jam 2024.',
    },
    'chispa-creativa': {
      title: '“Creative Spark” talk',
      description:
        'I shared the creative process behind Loop Cat: from the first idea to the design decisions and the emotional side of development.',
    },
    'tepic-jam-2019': {
      title: '2nd place · Tepic Jam',
      description: 'Second place with an entry recognized for its creativity, gameplay and teamwork.',
    },
  }),
  journal: translate(es.journal, {
    'stuck-pixel-studio': {
      title: 'Stuck Pixel Studio is born',
      description: 'We founded Stuck Pixel Studio, the studio behind Knock Time.',
    },
    'loop-cat-sketch': {
      title: 'First Loop Cat sketches',
      description: 'The very first design of the Loop Cat sprite.',
    },
    'talent-land': {
      title: '999 Laugh Souls at Talent Land',
      description:
        'The CODEVIN community presented our Global Game Jam game in a talk, and attendees played it on Android.',
    },
    'ggj-2024': {
      description: 'The jam where we won Community Best Game with 999 Laugh Souls.',
    },
    'otro-tetris': {
      title: 'Another Tetris',
      description: 'A Tetris for PICO-8 that runs on handheld consoles.',
    },
    'james-is-bananas': {
      description: 'Music and sound effects for my friends at Bear Boy Studios.',
    },
    'san-battle': {
      title: 'Presenting San Battle',
      description: 'My first in-person game jam, where we took 2nd place.',
    },
  }),
  capabilities: [
    {
      title: 'Game development',
      description: 'GameMaker Studio, Godot and custom engines.',
      tags: ['GameMaker Studio 2', 'Godot', 'Custom engines', '2D physics'],
    },
    {
      title: 'Art and music',
      description: '2D animation, visual effects and music composition.',
      tags: ['Pixel art', 'Chiptune', 'SFX', 'OST composition'],
    },
    {
      title: 'Player experience',
      description: 'Game design and player psychology.',
      tags: ['Game feel', 'Level design', 'Arcade pacing', 'UX'],
    },
    {
      title: 'Tools and workflow',
      description: 'Custom tools, asset management and optimization.',
      tags: ['Git', 'Optimization', 'Tooling', 'GBA / Web export'],
    },
  ],
  stack: [
    {
      label: 'Engines',
      items: [
        { name: 'GameMaker Studio 2', level: 'Expert', top: true },
        { name: 'Godot', level: 'Advanced' },
        { name: 'Unity 2D', level: 'Advanced' },
        { name: 'PICO-8 / GBA', level: 'Expert', top: true },
      ],
    },
    {
      label: 'Code',
      items: [
        { name: 'TypeScript / JavaScript', level: 'Expert', top: true },
        { name: 'C# · C++', level: 'Solid' },
        { name: 'Python', level: 'Solid' },
      ],
    },
    {
      label: 'Art and audio',
      items: [
        { name: '2D pixel art', level: 'Expert', top: true },
        { name: 'Audio and chiptune', level: 'Expert', top: true },
      ],
    },
  ],
  socials: es.socials.map((s) => (s.name === 'Google Play' ? { ...s, handle: 'Android games' } : s)),
};
