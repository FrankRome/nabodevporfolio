export interface Project {
  id: number;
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
  title: string;
  organization: string;
  year: string;
  description: string;
  project: string;
  kind: 'Premio' | 'Charla';
  imageUrl: string;
  /** Ilustraciones con fondo transparente: se muestran completas, sin recortar. */
  imageContain?: boolean;
}

export interface JournalEntry {
  id: number;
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
  items: { name: string; level: string }[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
}
