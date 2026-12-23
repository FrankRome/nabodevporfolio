import type {
  Project,
  FeaturedProject,
  Award,
  JournalEntry,
  Capability,
  StackGroup,
  SocialLink,
} from '../types';

export const PROFILE = {
  name: 'Fran Romero',
  fullName: 'Francisco Romero Murillo',
  alias: 'Nabodev',
  role: 'Game Developer',
  location: 'Nayarit, México',
  photoUrl: 'https://devuego.lat/fotos/fran-romero-nabodev.jpg',
  headline: 'Diseño, programo y pongo música a videojuegos 2D.',
  intro:
    'Desarrollador indie de videojuegos en Nayarit, México. Trabajo de punta a punta: programación, diseño de mecánicas, pixel art y composición musical.',
  bio: [
    'Me apasiona programar, diseñar juegos, componer música y dar vida a mundos con pixel art y atmósfera retro.',
    'He participado en game jams nacionales e internacionales y he compartido mi experiencia en charlas sobre desarrollo indie.',
  ],
  facts: [
    { label: 'Lenguajes', value: 'JavaScript, TypeScript, C#, Python' },
    { label: 'Motores', value: 'GameMaker Studio 2, Unity, Godot' },
    { label: 'Música', value: 'Producción y composición para videojuegos' },
  ],
  stats: [
    { value: '2019', label: 'Primera game jam' },
    { value: '3', label: 'Premios en game jams' },
    { value: '1', label: 'Charla en conferencia' },
  ],
};

export const FEATURED: FeaturedProject = {
  title: 'Knock Time',
  platform: 'Game Boy Advance',
  genre: "Beat 'em up",
  status: 'Demo disponible',
  description:
    "Un beat 'em up para Game Boy Advance ambientado en Latinoamérica. Juegas como un boxeador dispuesto a todo para rescatar a su hermano de las manos de la policía corrupta.",
  imageUrl: 'https://img.itch.zone/aW1nLzI5OTcyOTYzLnBuZw==/315x250%23c/np%2Bc%2Bk.png',
  demoUrl: 'https://www.newgrounds.com/portal/view/1052492',
  itchUrl: 'https://stuck-pixel-studio.itch.io/knock-time',
};

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Loop Cat',
    genre: 'Arcade · Reflejos',
    role: 'Programación, arte y diseño',
    description:
      'Controla a Loop Cat mientras gira alrededor del centro de la mazmorra. Usa tus reflejos para esquivar obstáculos y enemigos en tu camino.',
    imageUrl: 'https://img.itch.zone/aW1nLzExMzI2NjMyLnBuZw==/original/03aDDH.png',
    link: 'https://nabo-games.itch.io/loop-cat',
    trailerUrl: 'https://www.youtube.com/watch?v=LKOyFtPGTYE',
    tags: ['GameMaker', 'Programación', 'Arte', 'Diseño'],
  },
  {
    id: 2,
    title: '999 Laugh Souls',
    genre: 'Roguelike · Supervivencia',
    role: 'Programación · Global Game Jam',
    description:
      'Roguelike de supervivencia 2D con animaciones absurdas y muchos payasos. Elegido Mejor Juego de la Comunidad en la Global Game Jam 2024.',
    imageUrl: 'https://img.itch.zone/aW1nLzE0ODgyOTQyLnBuZw==/original/sBoc1w.png',
    link: 'https://nabo-games.itch.io/999-souls-laugh',
    trailerUrl: 'https://www.youtube.com/watch?v=5l_vQzqz5hA',
    tags: ['GameMaker', 'Programación', 'Game Jam'],
  },
  {
    id: 3,
    title: 'Ghostle',
    genre: 'Puzzle · Exploración',
    role: 'Arte, sonido y música',
    description:
      'Explora una casa embrujada: usa la linterna para descubrir fantasmas y resolver acertijos.',
    imageUrl: 'https://img.itch.zone/aW1nLzE1ODQxMDc0LmdpZg==/315x250%23cm/qrzgg7.gif',
    link: 'https://luife.itch.io/ghostle',
    trailerUrl: 'https://www.youtube.com/watch?v=IrdEZ2C4MSw',
    tags: ['Arte', 'Sonido', 'Música'],
  },
];

const BEACONS = 'https://cdn.beacons.ai/user_content/aFksGMKPE5Y5DcXmLmJ2KfSL65f2/referenced_images/';

export const AWARDS: Award[] = [
  {
    title: 'Puesto #10 · GBA Jam 2026',
    organization: 'GBA Jam',
    year: '2026',
    kind: 'Premio',
    project: 'Knock Time',
    description:
      'Knock Time, nuestro beat \'em up para Game Boy Advance, quedó en el puesto 10 de la GBA Jam 2026.',
    imageUrl: '/images/knock-time-gbajam-2026.png',
    imageContain: true,
  },
  {
    title: 'Mejor Juego de la Comunidad',
    organization: 'Global Game Jam · Sede Tepic, Nayarit',
    year: '2024',
    kind: 'Premio',
    project: '999 Laugh Souls',
    description:
      'Nuestro proyecto fue elegido por la comunidad como el mejor juego de la sede Tepic en la Global Game Jam 2024.',
    imageUrl:
      BEACONS +
      'b0f3f31a-2da1-474d-aee5-0efdd94d68eb__link-in-bio__image-block__ccbf701b-d956-4e0e-b3e8-3b39a196b0ed__1caf8add-92a0-4123-9fa4-50353e261a19__0c154022-0c1f-443a-a719-f112af1666c6.jpg?t=1738524876898',
  },
  {
    title: 'Charla «Chispa Creativa»',
    organization: 'CODEVIN Conference',
    year: '2024',
    kind: 'Charla',
    project: 'Loop Cat',
    description:
      'Compartí el proceso creativo de Loop Cat: desde la idea inicial hasta las decisiones de diseño y los aspectos emocionales del desarrollo.',
    imageUrl:
      BEACONS +
      '91bd6294-0c07-49ec-9830-303e7e10e267__link-in-bio__image-block__ccbf701b-d956-4e0e-b3e8-3b39a196b0ed__1caf8add-92a0-4123-9fa4-50353e261a19__771cf516-e53a-48e6-ae9a-a49ec41033d9.jpg?t=1738524867105',
  },
  {
    title: '2.º lugar · Tepic Jam',
    organization: 'CODEVIN',
    year: '2019',
    kind: 'Premio',
    project: 'San Battle',
    description:
      'Segundo lugar con una propuesta reconocida por su creatividad, jugabilidad y trabajo en equipo.',
    imageUrl:
      BEACONS +
      'e4b31ceb-3f2f-4b70-ad91-fe821d8ecc3d__link-in-bio__image-block__ccbf701b-d956-4e0e-b3e8-3b39a196b0ed__1caf8add-92a0-4123-9fa4-50353e261a19__c44efe04-4d92-4c63-b9e4-f2d4dd1324ae.jpg?t=1738524855331',
  },
];

export const JOURNAL: JournalEntry[] = [
  {
    id: 7,
    title: 'Nace Stuck Pixel Studio',
    date: '2026',
    description: 'Fundamos Stuck Pixel Studio, el estudio detrás de Knock Time.',
    imageUrl: '/images/stuck-pixel-studio-logo.png',
  },
  {
    id: 4,
    title: 'Primeros bocetos de Loop Cat',
    date: '2024-06',
    description: 'El primer diseño del sprite de Loop Cat.',
    imageUrl: 'https://pbs.twimg.com/media/FVF9jWyUcAA0Ph0?format=jpg&name=large',
  },
  {
    id: 3,
    title: '999 Laugh Souls en Talent Land',
    date: '2024-04',
    description:
      'La comunidad CODEVIN presentó nuestro juego de la Global Game Jam en una charla; los asistentes lo probaron en Android.',
    imageUrl: 'https://pbs.twimg.com/media/GgOWFDgaYAAt8g2?format=jpg&name=large',
  },
  {
    id: 1,
    title: 'Global Game Jam 2024',
    date: '2024-01',
    description: 'La jam donde ganamos Mejor Juego de la Comunidad con 999 Laugh Souls.',
    imageUrl:
      BEACONS +
      '95ef4e91-ec7c-43b3-82ef-5d3ffdc2aca0__link-in-bio__image-block__ccbf701b-d956-4e0e-b3e8-3b39a196b0ed__1caf8add-92a0-4123-9fa4-50353e261a19__f5f35c84-d360-4043-9dd1-b6025c288012.jpg?t=1738524872295',
  },
  {
    id: 5,
    title: 'Otro Tetris',
    date: '2023-09',
    description: 'Un Tetris para PICO-8 que corre en consolas portátiles.',
    imageUrl: 'https://pbs.twimg.com/media/F492w9zbYAAQBVO?format=jpg&name=4096x4096',
  },
  {
    id: 6,
    title: 'James is Bananas',
    date: '2023-01',
    description: 'Música y efectos de sonido para el juego de mis amigos de Bear Boy Studios.',
    imageUrl: 'https://pbs.twimg.com/media/FlVGQqwaEAEY9aF?format=jpg&name=4096x4096',
  },
  {
    id: 2,
    title: 'Presentación de San Battle',
    date: '2019-11',
    description: 'Mi primera game jam presencial, donde obtuvimos el 2.º lugar.',
    imageUrl:
      BEACONS +
      '25d96da0-b6dd-4746-aff6-0921aedc63fa__link-in-bio__image-block__ccbf701b-d956-4e0e-b3e8-3b39a196b0ed__1caf8add-92a0-4123-9fa4-50353e261a19__019f8340-4235-43b7-b68c-237e4b375f17.jpg?t=1738524847691',
  },
];

export const CAPABILITIES: Capability[] = [
  {
    title: 'Desarrollo de juegos',
    description: 'GameMaker Studio, Godot y motores personalizados.',
    tags: ['GameMaker Studio 2', 'Godot', 'Motores propios', 'Física 2D'],
  },
  {
    title: 'Arte y música',
    description: 'Animación 2D, efectos visuales y composición musical.',
    tags: ['Pixel art', 'Chiptune', 'SFX', 'Composición OST'],
  },
  {
    title: 'Experiencia de juego',
    description: 'Diseño de juegos y psicología del jugador.',
    tags: ['Game feel', 'Diseño de niveles', 'Ritmo arcade', 'UX'],
  },
  {
    title: 'Herramientas y flujo',
    description: 'Herramientas propias, gestión de recursos y optimización.',
    tags: ['Git', 'Optimización', 'Tooling', 'Export GBA / Web'],
  },
];

export const STACK: StackGroup[] = [
  {
    label: 'Motores',
    items: [
      { name: 'GameMaker Studio 2', level: 'Experto' },
      { name: 'Godot', level: 'Avanzado' },
      { name: 'Unity 2D', level: 'Avanzado' },
      { name: 'PICO-8 / GBA', level: 'Experto' },
    ],
  },
  {
    label: 'Código',
    items: [
      { name: 'TypeScript / JavaScript', level: 'Experto' },
      { name: 'C# · C++', level: 'Sólido' },
      { name: 'Python', level: 'Sólido' },
    ],
  },
  {
    label: 'Arte y audio',
    items: [
      { name: 'Pixel art 2D', level: 'Experto' },
      { name: 'Audio y chiptune', level: 'Experto' },
    ],
  },
];

export const SOCIALS: SocialLink[] = [
  { name: 'itch.io', handle: 'nabo-games', url: 'https://nabo-games.itch.io/' },
  { name: 'YouTube', handle: '@nabodev', url: 'https://www.youtube.com/@nabodev' },
  { name: 'LinkedIn', handle: 'Fran Romero', url: 'https://www.linkedin.com/in/fran-rome-016109172/' },
  { name: 'X', handle: '@nabodrop', url: 'https://x.com/nabodrop' },
  { name: 'Instagram', handle: '@nabodrop', url: 'https://www.instagram.com/nabodrop/' },
  { name: 'Google Play', handle: 'Juegos Android', url: 'https://play.google.com/store/apps/dev?id=6277823320637847447' },
];
