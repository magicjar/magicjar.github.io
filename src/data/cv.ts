export const profile = {
  name: 'Fajar Setya Budi',
  title: 'Senior Game Programmer',
  location: 'Indonesia, available for remote work',
  email: 'fajarsetya@proton.me' as string,
  site: 'jar.web.id',
  github: 'https://github.com/magicjar',
  linkedin: 'https://linkedin.com/in/fajarsetya',
  intro:
    'Unity programmer with over four years of studio experience and solo games since 2017. First programmer on DADOO, an award-winning online multiplayer game with 100K+ downloads. Experienced in multiplayer, backend, store releases and build automation.',
};

export const contact = profile.email
  ? { href: `mailto:${profile.email}`, action: 'Email me' }
  : { href: profile.linkedin, action: 'Message me on LinkedIn' };

export const experience = [
  {
    title: 'Senior Game Programmer',
    company: 'Algorocks',
    period: 'Apr 2022 – Dec 2026',
    note: 'Game Programmer (2022–2023), Lead Programmer (2024), Senior Game Programmer (2025–2026). We had no strict roles, so programmers often worked on the same features.',
    groups: [
      {
        name: 'Mini Tank Mayhem',
        detail: 'Steam, Microsoft Store, Xbox Series X|S',
        result: 'Rated Very Positive on Steam, 88% positive reviews',
        points: [
          "Worked with the other programmers on cards, UI, animations, debugging tools and analytics.",
          "Designed a platform layer for achievements and store features, so adding a store doesn't mean changing game code.",
          'Implemented cloud saves and published the game to each store.',
        ],
      },
      {
        name: 'DADOO',
        detail: 'Android, iOS, PC',
        result: 'Google Play Best Made in Indonesia 2024, 100K+ downloads, 4.7 rating',
        points: [
          'Started as the only programmer and designed the underlying systems.',
          'Built real-time matches with Photon PUN 2, including bots and reconnection for dropped players.',
          'Built the online backend with PlayFab and wrote its Azure Functions, covering accounts, shop, currency, rewards, leaderboards, matchmaking and events.',
          'Created an extensible skill card system, where a new effect is added by extending a class.',
          'Built the tutorial and integrated ads and in-app purchases.',
        ],
      },
      {
        name: 'Release automation and maintenance',
        detail: '',
        points: [
          'Automated most builds, store uploads and tester notifications, first with GameCI and later on a self-hosted GitHub Actions runner.',
          'Did occasional maintenance on Grammarian Ltd, an existing game: bug fixes and Google Play updates.',
        ],
      },
    ],
  },
  {
    title: 'Independent Game and Full-Stack Developer',
    company: '',
    period: '2017 – Present',
    note: '',
    groups: [
      {
        name: '',
        detail: '',
        points: [
          'Made five Android games in Unity: Crazy Pedicab Driver, Animal Drifter, The Shape?, Storming Area 15 and Underdwellers.',
          'Designed, built and launched two web applications on my own using C#, .NET and ABP Framework.',
          'Integrated the OpenAI API into both applications.',
          'Run and maintain a Debian server and a Proxmox mini PC, and use n8n to automate data updates.',
          'Published open-source tools, including ABP Localization Sync (C#) and Nusantara Valid (TypeScript).',
        ],
      },
    ],
  },
];

export const skills = [
  { name: 'Game development', items: ['Unity', 'C#', 'Photon PUN 2', 'PlayFab', 'Azure Functions'] },
  { name: 'Publishing', items: ['Google Play', 'App Store', 'Steam', 'Microsoft Store', 'Xbox Series X|S'] },
  { name: 'DevOps', items: ['GitHub Actions', 'GameCI', 'Git', 'Linux (Debian)', 'Docker', 'Traefik', 'Cloudflare (Workers, R2, Tunnel)', 'Proxmox', 'n8n'] },
  { name: 'Full-stack web', items: ['.NET', 'ASP.NET Core MVC', 'Blazor', 'ABP Framework', 'PostgreSQL', 'JavaScript', 'TypeScript'] },
  { name: 'AI', items: ['OpenAI API', 'Claude', 'OpenCode'] },
  { name: 'Art tools', items: ['Blender', 'Photoshop'] },
  { name: 'Languages', items: ['Indonesian (native)', 'English (professional reading and writing, intermediate speaking)'] },
];

export const education = {
  degree: "Bachelor's degree in Informatics (Teknik Informatika, S.Kom)",
  school: 'STMIK AMIKOM Yogyakarta',
  period: '2012 – 2016',
};
