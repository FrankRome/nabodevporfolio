import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import App from './App';
import { CONTENT, langFromPath } from './content';
import './index.css';

const lang = langFromPath(window.location.pathname);
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

if (root.hasChildNodes()) {
  // Producción: el HTML ya viene pre-renderizado (scripts/prerender.mjs).
  hydrateRoot(root, app);
} else {
  // Desarrollo: no hay pre-render, así que se ajustan título e idioma aquí.
  document.documentElement.lang = lang;
  document.title = CONTENT[lang].seo.title;
  createRoot(root).render(app);
}
