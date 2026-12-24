import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import type { Lang } from './types';

export { renderHead } from './seo';
export { LANG_PATH, SITE_URL } from './content';

export function render(lang: Lang): string {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
}
