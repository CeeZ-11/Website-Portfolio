// Earlier and personal projects, shown as a compact list below the featured work.

export interface EarlierProject {
  title: string;
  url: string;
  /** What the link opens: the running app or its source code. */
  kind: 'site' | 'code';
}

export interface EarlierGroup {
  name: string;
  projects: EarlierProject[];
}

const odin = (title: string, repo: string): EarlierProject => ({
  title,
  url: `https://ceez-11.github.io/${repo}/`,
  kind: 'site',
});

export const earlier: EarlierGroup[] = [
  {
    name: 'Personal',
    projects: [
      { title: 'Wedding RSVP', url: 'https://wedding-rsvp-bay-iota.vercel.app/', kind: 'site' },
      { title: 'WedSnap', url: 'https://wed-snap-nine.vercel.app/', kind: 'site' },
      // The live build is only a login screen without its backend, so link the code.
      { title: 'School Manager', url: 'https://github.com/CeeZ-11/School-Manager', kind: 'code' },
      { title: 'Pokémon Guessing Game', url: 'https://ceez-11.github.io/Pokemon-Guessing-Game/', kind: 'site' },
    ],
  },
  {
    name: 'The Odin Project',
    projects: [
      odin('Shopping Cart', 'Odin-Project-Shopping-Cart'),
      odin('Memory Card', 'Odin-Project-Memory-Card'),
      odin('CV Application', 'Odin-Project-CV-Application'),
      odin('Weather App', 'Odin-Project-Weather-App'),
      odin('Battleship', 'Odin-Project-Battleship'),
      odin('Todo List', 'Odin-Project-TodoList'),
      odin('Library', 'Odin-Project-Library'),
      odin('Restaurant Page', 'Odin-Project-Restaurant-Page'),
      odin('Tic-Tac-Toe', 'Odin-Project-Tic-Tac-Toe'),
      odin('Admin Dashboard', 'Odin-Project-Admin-Dashboard'),
      odin('Sign Up Form', 'Odin-Project-Sign-up-Form'),
      odin('Calculator', 'Odin-Project-Calculator'),
      odin('Etch a Sketch', 'Odin-Project-Etch-a-Sketch'),
      odin('Landing Page', 'Odin-Project-Landing-Page'),
      odin('Rock Paper Scissors', 'Odin-Project-Rock-Paper-Scissors'),
    ],
  },
];
