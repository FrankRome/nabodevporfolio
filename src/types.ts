export type Lang = 'es' | 'en';

export interface Project {
  id: string;
  title: string;
  genre: string;
  role: string;
  description: string;
  imageUrl: string;
  link: string;
  trailerUrl?: string;
  tags: string[];
}

export interface FeaturedProject {
  title: string;
  platform: string;
  genre: string;
  status: string;
  description: string;
  imageUrl: string;
  demoUrl: string;
  itchUrl: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
  project: string;
  kind: 'award' | 'talk';
  imageUrl: string;
  /** Ilustraciones con fondo transparente: se muestran completas, sin recortar. */
  imageContain?: boolean;
}

export interface JournalEntry {
  id: string;
  title: string;
  date: string; // YYYY-MM o YYYY
  description: string;
  imageUrl: string;
}

export interface Capability {
  title: string;
  description: string;
  tags: string[];
}

export interface StackGroup {
  label: string;
  items: { name: string; level: string; top?: boolean }[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
}

export interface Profile {
  name: string;
  fullName: string;
  alias: string;
  studio: string;
  role: string;
  location: string;
  /** Correo público de contacto. Vacío = no se muestra. */
  email: string;
  photoUrl: string;
  headline: string;
  intro: string;
  bio: string[];
  facts: { label: string; value: string }[];
  stats: { value: string; label: string }[];
}

export interface UiStrings {
  nav: { work: string; about: string; awards: string; process: string; contact: string; openMenu: string; closeMenu: string };
  hero: { ctaWork: string; ctaContact: string; photoAlt: string; disciplines: string };
  featured: { badge: string; eyebrow: string; playDemo: string; viewItch: string };
  work: { eyebrow: string; title: string; description: string; catalog: string; play: string; trailer: string; openOnItch: string };
  about: { eyebrow: string; title: string; stack: string };
  awards: { eyebrow: string; title: string; description: string; project: string; kinds: Record<Award['kind'], string> };
  journal: { eyebrow: string; title: string; description: string; months: string[] };
  contact: { eyebrow: string; title: string; text: string; email: string; backToTop: string };
  video: { trailer: string; close: string };
  screenshotOf: string;
  switchLang: { label: string; short: string };
}

export interface Seo {
  title: string;
  description: string;
  ogDescription: string;
  locale: string;
}

export interface Content {
  lang: Lang;
  seo: Seo;
  ui: UiStrings;
  profile: Profile;
  featured: FeaturedProject;
  projects: Project[];
  awards: Award[];
  journal: JournalEntry[];
  capabilities: Capability[];
  stack: StackGroup[];
  socials: SocialLink[];
}
