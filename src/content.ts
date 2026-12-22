// All the site's text, links and facts live in this file.
// Edit it freely: components only read from here.
//
// Sources for the facts below:
// - Solo Ship Kit: ../solo-ship-kit/kit.json and lead-magnet/prompt-card.md
// - Direction: github.com/Sergiu-ABC/direction-showcase (README)
// - Vitaly: github.com/Sergiu-ABC/Cs2Analyzer-Vitaly (README)
// - Washing machine: github.com/Sergiu-ABC/Washing-Machine-VHDL (README, AUTO_ROM.vhd)
// - PFP: github.com/Sergiu-ABC/pfp (README, game/data/); screenshots from the game's own test captures
// - Trading backtester: github.com/Sergiu-ABC/trading-backtester (README); screenshots of its local dashboard
// - Queue simulator, task suite: their repos (READMEs); screenshots of the apps running with sample input
// - Vitaly's screenshots: its dashboard running on made-up sample players, not real ones
// - Dates: each repo's git history (the washing machine's from its VHDL file headers)

export type Link = { label: string; href: string };

export type Fact = { label: string; value: string; note?: string; href?: string };

export const site = {
  name: 'Sergiu-Andrei Borca',
  shortName: 'Sergiu Borca',
  url: 'https://www.sergiuborca.dev',
  title: 'Sergiu-Andrei Borca · Software developer',
  description:
    'Sergiu-Andrei Borca, Computer Science student at UTCN in Cluj-Napoca. Java back ends, Flutter apps, a Godot multiplayer game and FPGA projects. Available for summer 2027 software internships.',
  email: 'sergiuborca30b@gmail.com',
  github: 'https://github.com/Sergiu-ABC',
  linkedin: 'https://www.linkedin.com/in/sergiu-borca-519220315/',
  // Set to '' to hide the availability line everywhere.
  availability: 'Available for summer 2027 internships',
  // The CV link shows only while `show` is true. The file lives in public/.
  cv: { show: true, href: '/Sergiu-Andrei-Borca-CV.pdf', label: 'CV' },
  // Shown in the footer.
  copyrightYear: __BUILD_YEAR__,
};

export const nav: Link[] = [
  { label: 'Projects', href: '#direction' },
  { label: 'Solo Ship Kit', href: '/solo-ship-kit/' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  headline: ['I build software', 'and ship it as products.'],
  intro:
    'Computer Science student at UTCN in Cluj-Napoca. I build Flutter apps and Java back ends, test them properly and see them through to release.',
  primary: { label: 'View projects', href: '#direction' },
  secondary: { label: 'Download CV', href: '/Sergiu-Andrei-Borca-CV.pdf' },
  // The short index of the log, shown beside the intro on wide screens.
  indexTitle: 'Selected work',
};

export const kit = {
  id: 'solo-ship-kit',
  version: 'v0.1.0',
  date: 'Oct 2026',
  status: 'Waitlist open',
  title: 'Solo Ship Kit',
  subtitle: 'The Claude Code workflow and guardrails for shipping Flutter apps on your own.',
  forWho:
    'For Flutter and indie developers who already use Claude Code and want to ship without breaking things.',
  body: 'It’s the workflow I used to build Direction, written down: a structured prompt format, a guard hook that blocks configured secret-access patterns, and a repeatable loop for implementation, testing and review.',
  summary: 'An independent developer toolkit: a Flutter starter app, reusable Claude Code templates and a documented development workflow. The full kit is in development; the free Prompt Card is available now.',
  engineering: [
    'A Dart build pipeline generates documentation, image assets and release archives from one configuration file.',
    'Release checks flag secrets, signing keys and private files before packaging.',
  ],
  inside: [
    'A guide to the whole workflow',
    '20+ prompts, ready to fill in',
    'The drop-in setup: a guard hook for configured secret-access patterns, a read-only reviewer agent and four skills',
    'In Pro: a starter Flutter app wired with all of it',
  ],
  tiers: [
    {
      name: 'Prompt Card',
      status: 'Available now',
      price: 'Free',
      note: 'The 7-part prompt format, an annotated example, 5 prompts and the guard hook rules.',
    },
    {
      name: 'Core',
      status: 'At launch',
      price: '$24',
      note: 'The guide, 20+ prompts and the drop-in setup.',
    },
    {
      name: 'Pro',
      status: 'At launch',
      price: '$49',
      founding: '$29 on the waitlist',
      // "Free updates" is the kit's own Pro promise (solo-ship-kit/docs/BUILD_PLAN.md, CHANGELOG-KIT.md).
      note: 'Everything in Core, plus the starter Flutter app and free updates.',
    },
  ],
  launchNote: 'The full kit is in the works. People on the waitlist get Pro for $29 instead of $49.',
  primary: { label: 'Get the free Prompt Card', href: 'https://whop.com/checkout/plan_P4oepOLacbvS5' },
  secondary: { label: 'Join the waitlist', href: 'https://whop.com/checkout/plan_9pa15Bg4vhRVm' },
  actionsNote: 'Joining the waitlist is free: you only pay once your spot is approved. Both open Whop in a new tab.',
  loopTitle: 'The 9-step loop',
  loopIntro: 'Every feature goes through the same steps. The commit between features is the save point.',
  loop: [
    'Start a clean session',
    'Plan mode, then the prompt',
    'Check the plan',
    'Tests first',
    'Look at the changed screenshots (goldens)',
    'Format, analyze, test',
    'Review the diff yourself',
    'One commit per feature',
    'CHANGELOG and DECISIONS',
  ],
  notice:
    'Solo Ship Kit is independent: it is not affiliated with or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic. Flutter is a trademark of Google LLC.',
};

// `full` is the large file's size in pixels; it marks a wide screenshot. Phone screens leave it out.
export type Screen = { src: string; alt: string; caption?: string; full?: [number, number] };

// Files live in public/images/<dir>/.
export type Gallery = { dir: string; note?: string; screens: Screen[] };

export type Project = {
  id: string;
  date: string;
  status: string;
  title: string;
  // University projects get a smaller entry.
  minor?: boolean;
  tagline: string;
  summary: string;
  features: string[];
  facts: Fact[];
  tags: string[];
  engineering: { label: string; text: string }[];
  gallery: Gallery;
  links: Link[];
};

export const direction = {
  id: 'direction',
  date: 'Oct 2026',
  status: 'Closed testing on Google Play',
  title: 'Direction',
  tagline: 'Find what energizes you.',
  summary:
    'A Flutter app for Android and the web. A short strengths quiz finds what gives you energy, then the app plans one small step a day around it.',
  features: [
    'Strengths quiz: eight questions, five strengths',
    'A 7-day path built on your top strength',
    'A daily Day Plan across seven areas',
    'Evening check-ins that show which activities go with your best days',
    'Forgiving streaks: every 7 active days earn a rest day',
  ],
  facts: [
    { label: 'Automated tests', value: '384', note: 'incl. golden screenshot tests' },
    { label: 'Backend', value: 'None', note: 'offline-first, data stays on the device' },
    { label: 'Platforms', value: 'Android + web' },
    { label: 'Built with', value: 'The Solo Ship Kit workflow', href: '#solo-ship-kit' },
  ] satisfies Fact[],
  tags: ['Flutter', 'Dart', 'Android', 'Web', 'Golden tests'],
  engineering: [
    { label: 'Storage decision', text: 'Local storage keeps the app usable offline. Streaks and insights are derived from activity history instead of stored as separate counters.' },
    { label: 'Testing focus', text: 'Golden tests check screen appearance; fake-clock tests cover midnight, month changes and missed days.' },
  ],
  gallery: {
    dir: 'direction',
    screens: [
      {
        src: '01_profile',
        alt: 'Quiz result: “Curious Explorer with a Creator streak”, with a ring showing 55% Explorer and a written profile.',
      },
      { src: '02_path', alt: 'The 7-day path: one area a day, starting with Outdoors & Environment.' },
      { src: '03_home', alt: 'Home screen: day 3 of the 7-day path and today’s small step.' },
      { src: '04_day_plan', alt: 'Day Plan: 2 of 4 done, with “Get some fresh air” up next.' },
      { src: '05_energy_map', alt: 'Energy map: how each area of life has felt over the first 7 days.' },
      { src: '06_rest_days', alt: 'Progress: a 16-day streak and one saved rest day.' },
    ],
  } satisfies Gallery as Gallery,
  links: [
    { label: 'Try the web demo', href: 'https://sergiu-abc.github.io/direction-showcase/' },
    // The app's source is private; this repo holds the showcase, the web build and the APK.
    { label: 'Screenshots & details', href: 'https://github.com/Sergiu-ABC/direction-showcase' },
  ] satisfies Link[],
};

export const pfp: Project = {
  id: 'pfp',
  date: 'Nov 2026',
  status: 'Source on GitHub',
  title: 'PFP',
  tagline: 'A 3D online auto-battler for Windows, built in Godot 4.',
  summary:
    'Eight players draft creatures from a shared market, place them on a hex board and watch them fight each round. It plays against bots on your own computer, or online through a dedicated server.',
  features: [
    'A shop, gold and XP, items, pacts and 14 original creature families with synergies',
    'Private online rooms with a join code; bots fill the empty seats',
    'A dedicated UDP server for Linux that runs several rooms in one process',
    'Reconnecting with a token, and a version check when a player joins',
    'English and Romanian, with a test that fails on a missing translation',
  ],
  facts: [
    { label: 'Players per match', value: '8', note: 'people or bots' },
    { label: 'Creature families', value: '14' },
    { label: 'Balance simulations', value: '120 seeds', note: 'headless matches' },
    { label: 'Server', value: 'UDP, Linux', note: 'several rooms per process' },
  ],
  tags: ['Godot 4', 'GDScript', 'UDP', 'Node.js', 'Linux'],
  engineering: [
    { label: 'Rules without the interface', text: 'The game rules run headless. They were prototyped in JavaScript, ported to GDScript and checked against the prototype’s recorded outputs.' },
    { label: 'Testing focus', text: 'Scripted mouse and keyboard input plays full rounds, takes screenshots at several resolutions and compares gold, level, board and health with expected values.' },
  ],
  gallery: {
    dir: 'pfp',
    note: 'Most 3D models are CC0 assets by Quaternius.',
    screens: [
      { src: '01_fight', full: [1440, 810], caption: 'Fight', alt: 'A fight on the hex board: two teams of creatures trade hits, with damage numbers, health bars and the shop below.' },
      { src: '02_planning', full: [1440, 810], caption: 'Planning', alt: 'The planning phase: nine creatures placed on the blue half of the board, a full bench and five creatures in the shop.' },
      { src: '03_market', full: [1440, 810], caption: 'Shared market', alt: 'The opening market: nine creatures in a ring, each carrying an item, and the pick order of the eight players.' },
      { src: '04_pacts', full: [1440, 810], caption: 'Pacts', alt: 'Choosing a pact: three economy bonuses, Rain After Drought, Full Pantry and Keen Eye, each with a reroll button.' },
      { src: '05_lobby', full: [1366, 768], caption: 'Online room', alt: 'A private online room with its join code, two people ready and six free seats that bots will take.' },
    ],
  },
  links: [{ label: 'Source on GitHub', href: 'https://github.com/Sergiu-ABC/pfp' }],
};

export const backtester: Project = {
  id: 'trading-backtester',
  date: 'Nov 2026',
  status: 'Research tool, no live trading',
  title: 'Trading Research Backtester',
  tagline: 'Tests stock-trading rules honestly, and says so when they don’t hold up.',
  summary:
    'A Python framework that measures rule-based strategies on US stocks after costs, against buy-and-hold over the same days, and corrects for how many ideas were tried before one looked good.',
  features: [
    'A simulated broker with spread, commission, slippage and currency fees',
    'Limits on risk per trade and position size, plus a kill switch',
    'Walk-forward tuning that scores each setting on data it wasn’t tuned on',
    'A luck test that counts every rule variant tried',
    'A SQLite journal, HTML reports and a local dashboard',
  ],
  facts: [
    { label: 'Automated tests', value: '115' },
    { label: 'Held-out year', value: '+8.0%', note: 'after costs; holding SPY made +12.9%' },
    { label: 'Rule variants counted', value: '34' },
    { label: 'Stocks tested', value: '93', note: 'large US companies, daily bars' },
  ],
  tags: ['Python', 'Optuna', 'SQLite', 'pytest'],
  engineering: [
    { label: 'What the results say', text: 'The intraday rules lost money after costs and were rejected. The rule that was kept still trailed buy-and-hold in the held-out year, with about a 64% chance that its edge is more than luck.' },
    { label: 'One code path', text: 'The engine is event-driven, so a strategy runs through the same code in a backtest as it would live. The value of the project is the testing method, not a winning strategy.' },
  ],
  gallery: {
    dir: 'backtester',
    note: 'Simulated results on a $10,000 test account, not real money.',
    screens: [
      { src: '01_equity', full: [1259, 620], caption: 'Held-out year', alt: 'Dashboard chart of the simulated account over the held-out year: from $10,000 to a gain of $798 after costs, 76 trades, largest fall 7.4%.' },
      { src: '02_tests', full: [1259, 409], caption: 'Against buy-and-hold', alt: 'Test results after costs: +8.0% in the held-out year against +12.9% for holding SPY, and +117.2% over the nine earlier years against +263.2%.' },
      { src: '03_rules', full: [956, 590], caption: 'The rule in plain words', alt: 'The active rule in plain words: buy above the 50-day high, sell below the 20-day low, with the risk limits and assumed costs.' },
    ],
  },
  links: [{ label: 'Source on GitHub', href: 'https://github.com/Sergiu-ABC/trading-backtester' }],
};

export const vitaly = {
  id: 'vitaly',
  date: 'May 2026',
  status: 'Open source on GitHub',
  title: 'Vitaly',
  tagline: 'CS2 player analytics: a Discord bot and a web dashboard in one Java process.',
  summary:
    'Turns FACEIT data into a scouting report: stats, playstyle across 30 archetypes, best maps and auto-veto, head-to-head compare and an ELO leaderboard.',
  highlights: [
    'Slow commands run on a worker pool, so the Discord gateway thread never blocks.',
    'A TTL cache and retries with backoff that honour Retry-After protect the shared API quota.',
    'The web API rate-limits each client and caps concurrent aggregations.',
    '29 JUnit tests against an in-process fake API, run in GitHub Actions CI.',
  ],
  commands: ['!stats', '!role', '!maps', '!compare', '!period', '!leaderboard'],
  engineering: [
    { label: 'Concurrency decision', text: 'Slow API calls run on a worker pool so Discord interactions can be acknowledged before the result is ready.' },
    { label: 'Failure handling', text: 'A shared cache reduces API calls. Retries respect Retry-After, while tests exercise failures against a fake upstream API.' },
  ],
  // The architecture, from the repo's README.
  flow: {
    inputs: [
      { name: 'Discord gateway', to: 'DiscordBot', detail: 'worker pool' },
      { name: 'Browser', to: 'WebDashboard', detail: 'Javalin + rate limiter' },
    ],
    core: { name: 'FaceitApiClient', detail: 'timeouts · retry · TTL cache' },
    store: { name: 'PlayerRepository', detail: 'SQLite leaderboard' },
    external: { name: 'FACEIT Data API', detail: 'v4' },
  },
  facts: [
    { label: 'Playstyle archetypes', value: '30' },
    { label: 'JUnit tests', value: '29' },
    { label: 'Profile cache', value: '5 min' },
    { label: 'Scoreboard cache', value: '24 h' },
  ] satisfies Fact[],
  gallery: {
    dir: 'vitaly',
    note: 'The web dashboard, running on sample players.',
    screens: [
      { src: '01_profile', full: [1440, 911], caption: 'Scouting report', alt: 'Web dashboard with a sample player’s report: level, ELO and three playstyles, The Closer, Trade Fragger and Versatile Flex.' },
      { src: '02_maps', full: [1440, 911], caption: 'Maps', alt: 'Map Mastery for a sample player: win rate and K/D on five maps, with the best and the worst one marked.' },
      { src: '03_compare', full: [1440, 911], caption: 'Compare', alt: 'Two sample players compared on K/D, win rate, damage, headshots, entries and clutches, with a crown on the better value.' },
    ],
  } satisfies Gallery as Gallery,
  tags: ['Java 21', 'JDA 5', 'Javalin 6', 'SQLite', 'JUnit 5', 'GitHub Actions'],
  links: [{ label: 'Source on GitHub', href: 'https://github.com/Sergiu-ABC/Cs2Analyzer-Vitaly' }] satisfies Link[],
};

export type WashProgram = {
  id: string;
  label: string;
  temp: number;
  rpm: number;
  prewash: boolean;
  extraRinse: boolean;
};

export const washer = {
  id: 'washing-machine',
  date: 'May 2025',
  status: 'Runs on a Nexys A7',
  title: 'Washing Machine Controller',
  tagline: 'A finite state machine in VHDL, running on a Nexys A7 FPGA board.',
  summary:
    'A manual mode and five automatic programs. The control unit (the state machine) drives an execution unit: timers, heater, door lock, time calculator, 7-segment display and LEDs.',
  demoTitle: 'Pick a program',
  demoNote: 'Choose a program from the board’s ROM, then advance one stage at a time. Optional stages are skipped automatically.',
  statesNote:
    'The FSM has 12 states: these 8 wash stages, plus inactive, manual_mode, auto_mode and calc_time before a wash starts.',
  // From AUTO_ROM.vhd.
  programs: [
    { id: 'P0', label: '30 °C, 1200 rpm', temp: 30, rpm: 1200, prewash: false, extraRinse: false },
    { id: 'P1', label: '60 °C, 800 rpm', temp: 60, rpm: 800, prewash: false, extraRinse: false },
    { id: 'P2', label: '40 °C, extra rinse', temp: 40, rpm: 1000, prewash: false, extraRinse: true },
    { id: 'P3', label: '40 °C, prewash', temp: 40, rpm: 1000, prewash: true, extraRinse: false },
    { id: 'P4', label: '90 °C, extra rinse', temp: 90, rpm: 1200, prewash: false, extraRinse: true },
  ] satisfies WashProgram[],
  // The wash stages from state_pack.vhd, in the order the FSM runs them.
  stages: [
    { state: 'wait_start', label: 'Wait for start' },
    { state: 'water_heating', label: 'Heat water' },
    { state: 'prewashing', label: 'Prewash', optional: 'prewash' as const },
    { state: 'washing', label: 'Wash' },
    { state: 'rinsing', label: 'Rinse' },
    { state: 'extra_rinsing', label: 'Extra rinse', optional: 'extraRinse' as const },
    { state: 'centrifugation', label: 'Spin' },
    { state: 'finishing', label: 'Finish' },
  ],
  facts: [
    { label: 'FSM states', value: '12' },
    { label: 'Programs', value: '5', note: 'plus a manual mode' },
    { label: 'Board clock', value: '100 MHz' },
    { label: 'Test speed', value: '1 s = 1 wash minute' },
  ] satisfies Fact[],
  tags: ['VHDL', 'Vivado', 'Nexys A7', 'FSM'],
  links: [{ label: 'Source on GitHub', href: 'https://github.com/Sergiu-ABC/Washing-Machine-VHDL' }] satisfies Link[],
};

export const queueSimulator: Project = {
  id: 'queue-simulator',
  date: 'Mar 2026',
  status: 'University project',
  title: 'Queue Management Simulator',
  minor: true,
  tagline: 'Clients, checkout queues and one thread for each queue.',
  summary:
    'A real-time simulation of clients arriving at several queues. A scheduler sends each new client to a queue, and at the end the app reports how long people waited.',
  features: [
    'Set the clients, queues, arrival times and service times before a run',
    'Two ways to pick a queue: shortest remaining time or fewest clients',
    'A live log in the window, also saved to a text file',
    'Average waiting time, average service time and the busiest moment',
  ],
  facts: [
    { label: 'Threads', value: '1 per queue' },
    { label: 'Clock', value: '1 tick per second' },
    { label: 'Dispatch strategies', value: '2' },
  ],
  tags: ['Java', 'Concurrency', 'Swing', 'Maven'],
  engineering: [
    { label: 'Thread safety', text: 'Each queue is a LinkedBlockingQueue and its remaining work an AtomicInteger, so the scheduler can read queues while their threads serve clients.' },
    { label: 'Patterns', text: 'Strategy makes a new dispatch policy one new class. Observer keeps the simulation independent of Swing.' },
  ],
  gallery: {
    dir: 'queue-simulator',
    screens: [
      { src: '01_live', full: [1104, 1062], caption: 'During a run', alt: 'The simulator five seconds into a run: 12 clients and four queues, with the clients in each queue listed in the log.' },
      { src: '02_report', full: [1104, 1062], caption: 'Final report', alt: 'The report after the same run: average waiting time 2.67, average service time 4.00 and a peak of 11 clients at second 6.' },
    ],
  },
  links: [{ label: 'Source on GitHub', href: 'https://github.com/Sergiu-ABC/Queue-Management-Simulator' }],
};

export const taskSuite: Project = {
  id: 'task-suite',
  date: 'Mar 2026',
  status: 'University project',
  title: 'Task Management Suite',
  minor: true,
  tagline: 'Assign work, nest it, and see who has too much of it.',
  summary:
    'A desktop app for giving tasks to employees and tracking their progress. A task is either a start and end hour or a group of other tasks.',
  features: [
    'Simple tasks, and complex tasks built from subtasks',
    'Completed or uncompleted status for every task',
    'Reports on hours worked, people over 40 hours and task counts',
    'Data saved when the window closes and loaded at the next start',
  ],
  facts: [
    { label: 'Reports', value: '3' },
    { label: 'Task types', value: '2', note: 'simple and complex' },
    { label: 'Workload alert', value: '40 h' },
  ],
  tags: ['Java', 'Swing', 'Streams', 'Maven'],
  engineering: [
    { label: 'Composite pattern', text: 'A complex task adds up the hours of its subtasks recursively, so the rest of the app treats both kinds the same way.' },
    { label: 'Sealed hierarchy', text: 'Task is a sealed class that permits only its two subclasses, so no other kind of task can be added by accident.' },
  ],
  gallery: {
    dir: 'task-suite',
    note: 'Shown with sample employees.',
    screens: [
      { src: '01_assign', full: [1440, 908], caption: 'Assigning tasks', alt: 'The app after adding three sample employees and giving them simple and complex tasks, with every action in the log.' },
      { src: '02_reports', full: [1440, 908], caption: 'Reports', alt: 'The three reports: hours per employee, one employee over 40 hours, and completed and uncompleted tasks for each person.' },
    ],
  },
  links: [{ label: 'Source on GitHub', href: 'https://github.com/Sergiu-ABC/Task-Management-Suite' }],
};

export const about = {
  title: 'About',
  paragraphs: [
    'I’m Sergiu, a Computer Science student at the Technical University of Cluj-Napoca. I like taking a project all the way: the tests, the store listing, the page that explains it.',
    'My projects span Flutter apps, Java services, an online game in Godot, a trading research backtester and an FPGA controller. In October 2026 I placed 95th globally at the Cloudflight Coding Contest.',
    'I’m looking for a summer 2027 software internship to contribute to an engineering team and learn from experienced developers.',
  ],
  stackTitle: 'Stack',
  stack: ['Java', 'Python', 'C', 'C++', 'SQL / PostgreSQL', 'Flutter / Dart', 'Godot / GDScript', 'PHP', 'HTML / CSS', 'VHDL'],
};

export const contact = {
  title: 'Get in touch',
  line: 'Questions about an internship, a project or the kit? Email is the fastest way to reach me.',
  copyLabel: 'Copy email',
  copiedLabel: 'Copied',
  // Shown if the browser blocks the clipboard; the address is selected instead.
  copyFailedLabel: 'Selected, copy it',
};

export const footer = {
  copyright: `© ${site.copyrightYear} Sergiu-Andrei Borca`,
  backToTop: 'Back to top',
};

// The index follows the portfolio's project order.
// Each row carries one number from the entry, so the proof shows in the first screen.
export const logIndex = [
  { date: direction.date, name: direction.title, status: direction.status, proof: '384 tests', href: `#${direction.id}` },
  { date: pfp.date, name: pfp.title, status: pfp.status, proof: '14 creature families', href: `#${pfp.id}` },
  { date: vitaly.date, name: vitaly.title, status: vitaly.status, proof: '29 tests, CI', href: `#${vitaly.id}` },
  { date: backtester.date, name: backtester.title, status: backtester.status, proof: '115 tests', href: `#${backtester.id}` },
  { date: washer.date, name: washer.title, status: washer.status, proof: '12-state FSM', href: `#${washer.id}` },
  { date: kit.date, name: kit.title, status: kit.status, proof: 'Developer toolkit', href: `#${kit.id}` },
];
