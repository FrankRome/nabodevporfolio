import type { Lang } from './types';
import { CONTENT, LANG_PATH, SITE_URL } from './content';

const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const abs = (path: string) => (path.startsWith('http') ? path : SITE_URL + path);
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Datos estructurados schema.org: persona, estudio, sitio y juegos. */
export function structuredData(lang: Lang) {
  const c = CONTENT[lang];
  const url = SITE_URL + LANG_PATH[lang];
  const personId = `${SITE_URL}/#person`;
  const studioId = `${SITE_URL}/#studio`;

  const games = [
    {
      '@type': 'VideoGame',
      name: c.featured.title,
      url: c.featured.itchUrl,
      image: abs(c.featured.imageUrl),
      description: c.featured.description,
      genre: c.featured.genre,
      gamePlatform: c.featured.platform,
      author: [{ '@id': personId }],
      publisher: { '@id': studioId },
    },
    ...c.projects.map((p) => ({
      '@type': 'VideoGame',
      name: p.title,
      url: p.link,
      image: abs(p.imageUrl),
      description: p.description,
      genre: p.genre.split(' · '),
      author: [{ '@id': personId }],
      ...(p.trailerUrl ? { sameAs: p.trailerUrl } : {}),
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL + '/',
        name: `${c.profile.name} · ${c.profile.alias}`,
        inLanguage: ['es', 'en'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: c.seo.title,
        description: c.seo.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': personId },
        primaryImageOfPage: OG_IMAGE,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: c.profile.name,
        givenName: 'Francisco',
        familyName: 'Romero Murillo',
        alternateName: [c.profile.fullName, c.profile.alias, 'Fran Nabo', 'nabodrop'],
        url: SITE_URL + '/',
        image: abs(c.profile.photoUrl),
        jobTitle: c.profile.role,
        description: c.profile.intro,
        address: { '@type': 'PostalAddress', addressRegion: 'Nayarit', addressCountry: 'MX' },
        ...(c.profile.email ? { email: `mailto:${c.profile.email}` } : {}),
        knowsAbout: [
          'Game development',
          'Game design',
          'Pixel art',
          'Chiptune',
          'GameMaker Studio 2',
          'Godot',
          'Unity',
          'Game Boy Advance',
        ],
        award: c.awards.filter((a) => a.kind === 'award').map((a) => `${a.title} — ${a.organization} (${a.year})`),
        worksFor: { '@id': studioId },
        sameAs: c.socials.map((s) => s.url),
      },
      {
        '@type': 'Organization',
        '@id': studioId,
        name: c.profile.studio,
        url: 'https://stuck-pixel-studio.itch.io/',
        logo: abs('/images/stuck-pixel-studio-logo.webp'),
        foundingDate: '2025-10',
        founder: { '@id': personId },
      },
      ...games,
    ],
  };
}

/** Etiquetas del <head> específicas de cada idioma. */
export function renderHead(lang: Lang): string {
  const c = CONTENT[lang];
  const url = SITE_URL + LANG_PATH[lang];
  const alt = (l: Lang) => SITE_URL + LANG_PATH[l];
  const json = JSON.stringify(structuredData(lang)).replace(/</g, '\\u003c');
  const otherLocale = CONTENT[lang === 'es' ? 'en' : 'es'].seo.locale;

  return [
    `<title>${esc(c.seo.title)}</title>`,
    `<meta name="description" content="${esc(c.seo.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="es" href="${alt('es')}" />`,
    `<link rel="alternate" hreflang="en" href="${alt('en')}" />`,
    `<link rel="alternate" hreflang="x-default" href="${alt('es')}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${esc(`${c.profile.name} · ${c.profile.alias}`)}" />`,
    `<meta property="og:title" content="${esc(c.seo.title)}" />`,
    `<meta property="og:description" content="${esc(c.seo.ogDescription)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:locale" content="${c.seo.locale}" />`,
    `<meta property="og:locale:alternate" content="${otherLocale}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(`${c.profile.name} — ${c.profile.role}`)}" />`,
    `<meta property="profile:first_name" content="Francisco" />`,
    `<meta property="profile:last_name" content="Romero Murillo" />`,
    `<meta property="profile:username" content="nabodev" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@nabodrop" />`,
    `<meta name="twitter:creator" content="@nabodrop" />`,
    `<meta name="twitter:title" content="${esc(c.seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(c.seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join('\n    ');
}
