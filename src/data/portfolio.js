// All project facts below were verified against the public repositories and
// live deployments (Nov 2026). Do not add projects, metrics or technologies
// that are not backed by the actual repositories.

export const featuredProjects = [
  {
    index: '01',
    title: 'BreakOff',
    year: '2026',
    category: 'Storefront / full-stack',
    description:
      'A monochrome clothing label with editorial product pages, accounts, cart and checkout. Built as a single Next.js app, with a Postgres-backed API and Stripe payments.',
    role: 'Design & development',
    stack: 'Next.js · TypeScript · PostgreSQL · Stripe',
    live: 'https://breakoff.vercel.app/',
    repo: 'https://github.com/HaiderNafees/breakoff',
    image: '/work/breakoff.jpg',
    width: 1500,
    height: 938,
    alt: 'BreakOff homepage: a black-and-white fashion storefront with the headline “Black, nothing else.”',
  },
  {
    index: '02',
    title: 'CalculusLearn',
    year: '2026',
    category: 'Education platform',
    description:
      '126 skills across six modules — limits through differential equations. Parameterised practice, live LaTeX input, interactive graphs and mastery tracking, with progress stored in the browser.',
    role: 'Design & development',
    stack: 'Angular 17 · TypeScript · Tailwind · MathJax · JSXGraph · ECharts',
    live: 'https://calculus-kappa.vercel.app/',
    repo: 'https://github.com/HaiderNafees/calculus',
    image: '/work/calculus.jpg',
    width: 1500,
    height: 1041,
    alt: 'CalculusLearn homepage with the headline “Master calculus, one skill at a time.”',
  },
  {
    index: '03',
    title: 'SMC Trading Bot',
    year: '2026',
    category: 'Python / automation',
    description:
      'A 24/7 market-structure bot: order blocks, fair value gaps, liquidity sweeps and Fibonacci zones, filtered by session timing and high-impact news. Signals and execution updates are delivered to Telegram behind hard risk caps, with a full backtesting harness.',
    role: 'Development',
    stack: 'Python · pandas · ccxt · Telegram Bot API · Render',
    live: null,
    repo: 'https://github.com/HaiderNafees/tradingbotwithtelgeram',
    image: null,
    system: {
      title: 'System overview',
      rows: [
        { key: 'Market data', value: 'ccxt · multi-pair' },
        { key: 'Structure', value: 'BOS · CHoCH · FVG' },
        { key: 'Zones', value: 'Order blocks · Fib' },
        { key: 'Filters', value: 'Session · news' },
        { key: 'Risk gate', value: '1% per trade' },
        { key: 'Output', value: 'Telegram alerts' },
      ],
      note: 'Repository only — no public demo',
      badge: '24/7 background worker',
    },
    alt: null,
  },
  {
    index: '04',
    title: 'HSK Chinese',
    year: '2026',
    category: 'Language learning',
    description:
      'A study platform for HSK 1–6: vocabulary, characters, grammar, listening and reading practice, plus full mock-exam preparation and saved progress across sessions.',
    role: 'Design & development',
    stack: 'React · TypeScript · Vite · PostgreSQL',
    live: 'https://hskapp-iota.vercel.app/',
    repo: 'https://github.com/HaiderNafees/hskapp',
    image: '/work/hsk-chinese.jpg',
    width: 1500,
    height: 525,
    alt: 'HSK Chinese homepage: “Learn Chinese, from the ground up.”',
  },
  {
    index: '05',
    title: 'Elysian Threads',
    year: '2026',
    category: 'Ecommerce frontend',
    description:
      'An editorial fashion storefront with a filterable catalogue, wishlist, local cart and mock authentication — a complete frontend prepared for a Supabase backend.',
    role: 'Design & development',
    stack: 'Next.js 15 · TypeScript · Tailwind CSS · shadcn/ui',
    live: 'https://elysianthreads.vercel.app/',
    repo: 'https://github.com/HaiderNafees/ElysianThreads',
    image: '/work/elysian-threads.jpg',
    width: 1500,
    height: 938,
    alt: 'Elysian Threads homepage: “Luxury Redefined” over a floral fashion editorial.',
  },
];

export const archiveProjects = [
  {
    name: 'Career Copilot',
    year: '2026',
    category: 'AI product site',
    href: 'https://career-copilot-ai-two.vercel.app/',
  },
  {
    name: 'MoonCoin',
    year: '2024',
    category: 'Web3 landing',
    href: 'https://haidernafees.github.io/mooncoin/',
  },
  {
    name: 'Neko Cat Coin',
    year: '2024',
    category: 'Web3 landing',
    href: 'https://haidernafees.github.io/nekocatcoin/',
  },
  {
    name: 'Sweet Delights',
    year: '2024',
    category: 'Bakery site',
    href: 'https://haidernafees.github.io/sweetdelight-cupcakes-theme/',
  },
  {
    name: 'HTML Quiz',
    year: '2026',
    category: 'Learning tool',
    href: 'https://htmlquiz-tan.vercel.app/',
  },
];

export const capabilities = [
  {
    index: '01',
    title: 'Frontend',
    items:
      'React · Next.js · TypeScript · JavaScript · Angular · Tailwind CSS · semantic HTML · responsive layout · accessibility',
  },
  {
    index: '02',
    title: 'Backend & data',
    items:
      'Python · Node.js · PostgreSQL · Supabase · REST APIs · Stripe integration · authentication flows',
  },
  {
    index: '03',
    title: 'CMS',
    items:
      'WordPress · custom theme development · PHP templates · content-structured business sites',
  },
  {
    index: '04',
    title: 'AI & automation',
    items:
      'Python automation · Telegram bot APIs · trading-signal automation · AI-assisted development workflows',
  },
  {
    index: '05',
    title: 'Tooling',
    items: 'Git · GitHub · Vite · Vercel · npm · Chrome DevTools',
  },
];

export const experience = [
  {
    year: '2021 — Now',
    role: 'Freelance Web Developer',
    org: 'Independent',
    description:
      'Designing and building responsive sites for small businesses and independent brands — marketing pages, WordPress themes and React storefronts, from first wireframe to deployment.',
  },
  {
    year: 'Jun 2022 — Apr 2023',
    role: 'Frontend Web Developer',
    org: 'MaltaThemes',
    description:
      'Worked on responsive product interfaces with a focus on frontend performance and UX, contributing to layouts and component work across live products.',
  },
];

export const education = [
  {
    year: 'Qualification',
    role: 'Associate Engineer',
    org: 'Computer Information Technology',
    description:
      'A foundation in programming, web technologies and information systems — the starting point for the frontend and automation work I do now.',
  },
  {
    year: 'Certification',
    role: 'Responsive Web Design',
    org: 'freeCodeCamp',
    description:
      'Verified certification covering responsive layout, accessibility and modern CSS fundamentals.',
    link: 'https://www.freecodecamp.org/certification/haidernafees07/responsive-web-design',
  },
];

export const social = {
  github: 'https://github.com/HaiderNafees',
  linkedin: 'https://www.linkedin.com/in/nafeeshaider07/',
  email: 'haidernafees161@gmail.com',
};

// Used when the public GitHub API is unavailable or rate-limited.
// Values mirror the live API response as of Nov 2026.
export const githubFallback = {
  stats: { repos: 32, languages: 6, since: 2020 },
  avatar: 'https://avatars.githubusercontent.com/u/67618579?s=160&v=4',
  languages: [
    { name: 'TypeScript', count: 11 },
    { name: 'JavaScript', count: 9 },
    { name: 'HTML', count: 7 },
    { name: 'Python', count: 3 },
  ],
  repos: [
    {
      name: 'breakoff',
      description:
        'A monochrome clothing storefront — Next.js, Postgres and Stripe in one app.',
      language: 'TypeScript',
      pushed_at: '2026-11-17T02:22:34Z',
      html_url: 'https://github.com/HaiderNafees/breakoff',
    },
    {
      name: 'calculus',
      description:
        'CalculusLearn — 126 interactive skills with practice, graphing and mastery tracking.',
      language: 'TypeScript',
      pushed_at: '2026-09-26T07:03:17Z',
      html_url: 'https://github.com/HaiderNafees/calculus',
    },
    {
      name: 'hskapp',
      description: 'HSK 1–6 Chinese learning platform for vocabulary and exam practice.',
      language: 'TypeScript',
      pushed_at: '2026-09-17T01:40:12Z',
      html_url: 'https://github.com/HaiderNafees/hskapp',
    },
    {
      name: 'ElysianThreads',
      description: 'Next.js 15 fashion storefront with catalogue, cart and wishlist.',
      language: 'TypeScript',
      pushed_at: '2026-02-22T03:59:22Z',
      html_url: 'https://github.com/HaiderNafees/ElysianThreads',
    },
    {
      name: 'tradingbotwithtelgeram',
      description: 'Python Smart Money Concepts bot with risk management and Telegram alerts.',
      language: 'Python',
      pushed_at: '2026-07-22T09:36:20Z',
      html_url: 'https://github.com/HaiderNafees/tradingbotwithtelgeram',
    },
    {
      name: 'career-copilot-AI-',
      description: 'Career Copilot — a free AI job-search product site built with React 19.',
      language: 'JavaScript',
      pushed_at: '2026-07-31T00:00:00Z',
      html_url: 'https://github.com/HaiderNafees/career-copilot-AI-',
    },
  ],
};

export const repoDescriptions = {
  breakoff: 'Monochrome clothing storefront — Next.js, Postgres, Stripe.',
  calculus: 'CalculusLearn — 126 interactive calculus skills with practice and graphing.',
  hskapp: 'HSK 1–6 Chinese learning platform for vocabulary and exam practice.',
  ElysianThreads: 'Next.js 15 fashion storefront with catalogue, cart and wishlist.',
  tradingbotwithtelgeram: 'Python SMC trading bot with risk management and Telegram alerts.',
  'career-copilot-AI-': 'Career Copilot — a free AI job-search product site built with React 19.',
  mooncoin: 'Crypto project landing page for MoonCoin.',
  nekocatcoin: 'Web3 landing page for Neko Cat Coin.',
  'sweetdelight-cupcakes-theme': 'WordPress theme for a cupcake business.',
  htmlquiz: 'A small HTML learning quiz.',
  c: 'A small web experiment.',
};

export const repoDisplayNames = {
  breakoff: 'BreakOff',
  calculus: 'CalculusLearn',
  hskapp: 'HSK Chinese',
  ElysianThreads: 'Elysian Threads',
  tradingbotwithtelgeram: 'SMC Trading Bot',
  'career-copilot-AI-': 'Career Copilot',
  mooncoin: 'MoonCoin',
  nekocatcoin: 'Neko Cat Coin',
  'sweetdelight-cupcakes-theme': 'Sweet Delights',
  htmlquiz: 'HTML Quiz',
};

export const preferredRepos = [
  'breakoff',
  'calculus',
  'hskapp',
  'ElysianThreads',
  'tradingbotwithtelgeram',
  'career-copilot-AI-',
];
