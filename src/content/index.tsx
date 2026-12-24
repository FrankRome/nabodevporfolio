import React, { createContext, useContext } from 'react';
import type { Content, Lang } from '../types';
import { es } from './es';
import { en } from './en';

export const SITE_URL = 'https://www.franromero.art';
export const CONTENT: Record<Lang, Content> = { es, en };
export const LANG_PATH: Record<Lang, string> = { es: '/', en: '/en/' };

export const langFromPath = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'es');

const ContentContext = createContext<Content>(es);

export const ContentProvider: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => (
  <ContentContext.Provider value={CONTENT[lang]}>{children}</ContentContext.Provider>
);

export const useContent = () => useContext(ContentContext);

/** Reemplaza {title} y similares en las cadenas de interfaz. */
export const fmt = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
