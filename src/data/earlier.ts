// Earlier and personal projects, shown below the experience timeline. Tags come from each repo's
// own languages and package.json on GitHub, so they describe what was really used.
// Screenshots live in src/data/earlier-shots.ts (kept apart so tests can import this file).

export interface EarlierProject {
  /** Matches a key in earlier-shots.ts. */
  slug: string;
  title: string;
  url: string;
  /** What the link opens: the running app or its source code. */
  kind: 'site' | 'code';
  tags: string[];
}

/** The Odin Project apps, grouped by what they were built with, simplest first. */
export interface OdinStage {
  name: string;
  projects: EarlierProject[];
}

const odin = (slug: string, title: string, repo: string, tags: string[]): EarlierProject => ({
  slug,
  title,
  url: `https://ceez-11.github.io/${repo}/`,
  kind: 'site',
  tags,
});

export const personal: EarlierProject[] = [
  {
    slug: 'wedding-rsvp',
    title: 'Wedding RSVP',
    url: 'https://wedding-rsvp-bay-iota.vercel.app/',
    kind: 'site',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    slug: 'wedsnap',
    title: 'WedSnap',
    url: 'https://wed-snap-nine.vercel.app/',
    kind: 'site',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  // The live build is only a login screen without its backend, so link the code.
  {
    slug: 'school-manager',
    title: 'School Manager',
    url: 'https://github.com/CeeZ-11/School-Manager',
    kind: 'code',
    tags: ['React', 'Vite'],
  },
  {
    slug: 'pokemon-guessing-game',
    title: 'Pokémon Guessing Game',
    url: 'https://ceez-11.github.io/Pokemon-Guessing-Game/',
    kind: 'site',
    tags: ['React', 'Vite'],
  },
];

const JS = ['JavaScript'];

export const odinStages: OdinStage[] = [
  {
    name: 'HTML & CSS',
    projects: [
      odin('landing-page', 'Landing Page', 'Odin-Project-Landing-Page', ['HTML', 'CSS']),
      odin('admin-dashboard', 'Admin Dashboard', 'Odin-Project-Admin-Dashboard', ['HTML', 'CSS']),
    ],
  },
  {
    name: 'JavaScript',
    projects: [
      odin('rock-paper-scissors', 'Rock Paper Scissors', 'Odin-Project-Rock-Paper-Scissors', JS),
      odin('etch-a-sketch', 'Etch a Sketch', 'Odin-Project-Etch-a-Sketch', JS),
      odin('calculator', 'Calculator', 'Odin-Project-Calculator', JS),
      odin('signup-form', 'Sign Up Form', 'Odin-Project-Sign-up-Form', JS),
      odin('library', 'Library', 'Odin-Project-Library', JS),
      odin('tic-tac-toe', 'Tic-Tac-Toe', 'Odin-Project-Tic-Tac-Toe', JS),
      odin('restaurant-page', 'Restaurant Page', 'Odin-Project-Restaurant-Page', ['JavaScript', 'Webpack']),
      odin('todo-list', 'Todo List', 'Odin-Project-TodoList', ['JavaScript', 'Webpack']),
      odin('weather-app', 'Weather App', 'Odin-Project-Weather-App', JS),
      odin('battleship', 'Battleship', 'Odin-Project-Battleship', ['JavaScript', 'Jest']),
    ],
  },
  {
    name: 'React',
    projects: [
      odin('cv-application', 'CV Application', 'Odin-Project-CV-Application', ['React', 'Vite']),
      odin('memory-card', 'Memory Card', 'Odin-Project-Memory-Card', ['React', 'Vite']),
      odin('shopping-cart', 'Shopping Cart', 'Odin-Project-Shopping-Cart', ['React', 'Vite']),
    ],
  },
];

/** Every earlier project, for checks that cover them all. */
export const allEarlier: EarlierProject[] = [...personal, ...odinStages.flatMap((s) => s.projects)];
