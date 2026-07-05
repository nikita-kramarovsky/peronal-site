export type Project = {
  id: string;
  title: string;
  description: string;
  image?: string;
  technologies: string[];
  link?: string;
  client?: string;
};

export const projects: Project[] = [
  {
    id: 'stepbook',
    title: 'Stepbook',
    description: 'A Storybook for typed LLM pipelines: edit one step and only the affected steps replay from cache, instead of re-running the whole pipeline to iterate on the last one. Structural run-diffs, stability and cost telemetry, a local-first CLI. MIT-licensed.',
    image: '/projects/stepbook.png',
    technologies: ['TypeScript', 'Zod', 'React', 'Vite'],
    link: 'https://stepbook.dev'
  },
  {
    id: 'reelgenius',
    title: 'ReelGenius',
    description: 'A learning platform that teaches through film: movie and TV scenes built into standards-aligned lessons, an LLM layer that grades student answers, and video streaming throughout.',
    image: '/projects/reelgenius.png',
    technologies: ['Node.js', 'React', 'LLM', 'Docker'],
    link: 'https://reelgenius.com'
  },
  {
    id: 'spindl',
    title: 'Spindl Platform',
    description: 'Architected and built a full platform-as-a-service (like Supabase) for powering Red Thread\'s projects. Modular systems for identity, data, media, communication, and LMS with custom infrastructure deployment.',
    image: '/projects/spindl.png',
    technologies: ['React', 'Node.js', 'Kubernetes', 'Docker', 'Terraform', 'Postgres', 'Redis'],
    client: 'Red Thread Innovations'
  },
  {
    id: 'figma_exporter',
    title: 'Figma Exporter',
    description: 'CLI tool that extracts components from Figma and generates full-fledged projects in React, React Native, etc. Integrates design systems, supports theming, and accelerates UI engineering workflows.',
    image: '/projects/exporter.png',
    technologies: ['Node.js', 'TypeScript']
  },
  {
    id: 'vivid_seats',
    title: 'Capital One Entertainment',
    description: 'A high-end white-label ticketing experience built exclusively for Capital One users. Required tight UX polish, partner compliance, and performance for scale.',
    image: '/projects/cp1.png',
    technologies: ['React', 'Node.js', 'Docker'],
    client: 'Capital One Entertainment',
    link: 'https://entertainment.capitalone.com/'
  },
  {
    id: 'myrogers',
    title: 'MyRogers',
    description: 'Major telecom app rearchitected from the ground up. Influenced the design, led performance optimization, and oversaw Jenkins CI setup for millions of users.',
    image: '/projects/rogers-myrogers.png',
    technologies: ['Kotlin', 'Android'],
    client: 'Rogers',
    link: 'https://play.google.com/store/apps/details?id=com.fivemobile.myaccount&hl=en_CA'
  },
  /* Trimmed from the lineup to keep it current — older platforms (FireTV, BB10).
     Kept here rather than deleted in case they're wanted back.
  {
    id: 'hearst_tv',
    title: 'Hearst TV',
    description: 'FireTV apps for 26 local channels. Managed custom video player, codec fixes, and brand-specific packaging for streaming media delivery.',
    image: '/projects/hearst.png',
    technologies: ['Java', 'FireTV'],
    client: 'Hearst',
    link: 'https://www.amazon.com/KCRA-3-Sacramento-News-Weather/dp/B008524R2C'
  },
  {
    id: 'tim_hortons',
    title: 'Tim Hortons',
    description: 'Native BB10 app with full feature set including NFC payments — rare and highly platform-specific mobile payment implementation.',
    image: '/projects/thbb10.jpeg',
    technologies: ['C++', 'BB10'],
    client: 'Tim Hortons',
    link: 'https://devblog.blackberry.com/en/2014/01/first-to-tap-and-pay-nfc-with-tim-hortons'
  }
  */
];

export const projectsIntro = 'Throughout my career, I\'ve led the development of various impactful projects across different industries. Here are some of the key projects I\'ve worked on.';