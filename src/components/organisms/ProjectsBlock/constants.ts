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
    id: 'spindl',
    title: 'Spindl Platform',
    description: 'Architected and built a full platform-as-a-service (like Supabase) for powering Red Thread\'s projects. Modular systems for identity, data, media, communication, and LMS with custom infrastructure deployment.',
    // image: '/projects/spindl.jpg',
    technologies: ['React', 'Node.js', 'GraphQL', 'Kubernetes', 'Docker', 'Terraform', 'Postgres', 'Redis'],
    client: 'Red Thread Innovations'
  },
  {
    id: 'figma-exporter',
    title: 'Figma Exporter',
    description: 'CLI tool that extracts components from Figma and generates full-fledged projects in React, React Native, etc. Integrates design systems, supports theming, and accelerates UI engineering workflows.',
    // image: '/projects/figma-exporter.jpg',
    technologies: ['Node.js', 'Figma API', 'TypeScript', 'CLI tools']
  },
  {
    id: 'vivid-seats',
    title: 'Capital One Entertainment',
    description: 'A high-end white-label ticketing experience built exclusively for Capital One users. Required tight UX polish, partner compliance, and performance for scale.',
    image: '/projects/cp1.png',
    technologies: ['React', 'Node.js', 'GraphQL', 'Analytics'],
    client: 'Capital One Entertainment',
    link: 'https://entertainment.capitalone.com/'
  },
  {
    id: 'myrogers',
    title: 'MyRogers',
    description: 'Major telecom app rearchitected from the ground up. Influenced the design, led performance optimization, and oversaw Jenkins CI setup for millions of users.',
    image: '/projects/rogers-myrogers.png',
    technologies: ['Kotlin', 'Java', 'Jenkins', 'RxJava'],
    client: 'Rogers',
    link: 'https://play.google.com/store/apps/details?id=com.fivemobile.myaccount&hl=en_CA'
  },
  {
    id: 'hearst-tv',
    title: 'Hearst TV',
    description: 'FireTV apps for 26 local channels. Managed custom video player, codec fixes, and brand-specific packaging for streaming media delivery.',
    image: '/projects/hearst.png',
    technologies: ['Java', 'Android TV', 'FireTV'],
    client: 'Hearst',
    link: 'https://www.amazon.com/KCRA-3-Sacramento-News-Weather/dp/B008524R2C'
  },
  {
    id: 'tim-hortons',
    title: 'Tim Hortons',
    description: 'Native BB10 app with full feature set including NFC payments — rare and highly platform-specific mobile payment implementation.',
    image: '/projects/thbb10.jpeg',
    technologies: ['C++', 'Cascades', 'BB10 SDK'],
    client: 'Tim Hortons',
    link: 'https://devblog.blackberry.com/en/2014/01/first-to-tap-and-pay-nfc-with-tim-hortons'
  }
];

export const projectsIntro = 'Throughout my career, I\'ve led the development of various impactful projects across different industries. Here are some of the key projects I\'ve worked on.';