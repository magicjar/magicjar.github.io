export const profile = {
  name: 'Fajar Setya Budi',
  title: 'Senior Game Programmer',
  location: 'Indonesia, available for remote work',
  email: 'fajarsetya@proton.me' as string,
  site: 'jar.web.id',
  github: 'https://github.com/magicjar',
  linkedin: 'https://linkedin.com/in/fajarsetya',
  intro:
    "Unity game programmer who takes games from first prototype to store release. At Algorocks I designed the systems behind DADOO, an online multiplayer game that won Best Made in Indonesia in Google Play's Best of 2024, and helped ship Mini Tank Mayhem on PC and Xbox Series X|S. I work in C# across gameplay, multiplayer, platform integration and build automation.",
};

export const contact = profile.email
  ? { href: `mailto:${profile.email}`, action: 'Email me' }
  : { href: profile.linkedin, action: 'Message me on LinkedIn' };

export const experience = [
  {
    title: 'Senior Game Programmer',
    company: 'Algorocks',
    period: 'Apr 2022 – Dec 2026',
    note: 'Game Programmer (2022–2023), Lead Programmer (2024), Senior Game Programmer (2025–2026)',
    groups: [
      {
        name: 'Mini Tank Mayhem',
        detail: 'Steam, Microsoft Store, Xbox Series X|S',
        points: [
          "Built card effects, UI, animations, debugging tools and analytics on top of the team's core card system.",
          'Designed a platform layer for achievements and store features, so a new store needs one integration.',
          'Implemented cloud saves and published the game to each store.',
        ],
      },
      {
        name: 'DADOO',
        detail: 'Android, iOS, PC',
        points: [
          'Reached 100K+ downloads and a 4.7 rating on Google Play.',
          'Started as the only programmer and designed the underlying systems.',
          'Built real-time matches with Photon PUN 2, including bots and reconnection for dropped players.',
          'Built the online backend with PlayFab and wrote its Azure Functions, covering accounts, shop, currency, rewards, leaderboards, matchmaking and events.',
          'Created an extensible skill card system with values that are easy to change in the Unity Inspector.',
          'Built the tutorial and integrated ads and in-app purchases.',
        ],
      },
      {
        name: 'Release automation and maintenance',
        detail: '',
        points: [
          'Automated most builds, store uploads and tester notifications, first with GameCI and later on a self-hosted GitHub Actions runner.',
          "Maintained Grammarian Ltd, an existing game recognised in Google Play's Best of 2022.",
        ],
      },
    ],
  },
  {
    title: 'Independent Game and Web Developer',
    company: '',
    period: '2017 – Present',
    note: '',
    groups: [
      {
        name: '',
        detail: '',
        points: [
          'Made five Android games in Unity: Crazy Pedicab Driver, Animal Drifter, The Shape?, Storming Area 15 and Underdwellers.',
          'Designed and built two web applications on my own using C#, .NET and ABP Framework.',
          'Integrated the OpenAI API into both, and use AI coding tools throughout development.',
          'Published open-source tools, including ABP Localization Sync (C#) and Nusantara Valid (TypeScript).',
        ],
      },
    ],
  },
];

export const skills = [
  { name: 'Game development', items: ['Unity', 'C#', 'Photon PUN 2', 'PlayFab', 'Azure Functions'] },
  { name: 'Publishing', items: ['Google Play', 'App Store', 'Steam', 'Microsoft Store', 'Xbox Series X|S'] },
  { name: 'DevOps', items: ['GitHub Actions', 'GameCI', 'Git'] },
  { name: 'Web', items: ['.NET', 'ASP.NET', 'ABP Framework', 'JavaScript', 'TypeScript', 'PHP', 'HTML', 'CSS'] },
  { name: 'AI', items: ['OpenAI API', 'Claude', 'OpenCode'] },
  { name: 'Art tools', items: ['Blender', 'Photoshop', 'CorelDRAW'] },
  { name: 'Languages', items: ['Indonesian (native)', 'English (intermediate)'] },
];

export const education = {
  degree: "Bachelor's degree in Information Technology (S.Kom)",
  school: 'STMIK AMIKOM Yogyakarta',
  period: '2012 – 2016',
};

export const certificates = [
  { title: 'C# (Basic)', issuer: 'HackerRank', year: '2022', url: 'https://www.hackerrank.com/certificates/8e7f755445e9' },
  { title: 'CSS', issuer: 'HackerRank', year: '2022', url: 'https://www.hackerrank.com/certificates/ec872f16ba56' },
  {
    title: 'Store Listing Workshop',
    issuer: 'Google Play Academy',
    year: '2021',
    url: '/assets/docs/Google_Play_Academy_Study_Jam_Store_Listing_Workshop_Certificate.pdf',
  },
];

export const interests = [
  { name: 'Open Source', icon: 'open-source' },
  { name: 'Startups', icon: 'startup' },
  { name: 'Business', icon: 'data' },
  { name: 'Gaming', icon: 'game-controller' },
  { name: 'Movies', icon: 'popcorn' },
  { name: 'Science Fiction', icon: 'space-ship' },
  { name: 'Blogging', icon: 'bloging' },
  { name: 'Coffee', icon: 'coffee' },
];
