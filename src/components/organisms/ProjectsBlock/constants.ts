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
    id: 'we-sites',
    title: 'WE Sites & WE Schools',
    description: 'Platform enabling educators and students to participate in service learning programs and track their impact through volunteering activities.',
    // image: '/projects/we-sites.jpg',
    technologies: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    client: 'WE'
  },
  {
    id: 'cssg',
    title: 'CSSG Portal',
    description: 'Canada Student Service Grant portal that connected students with volunteer opportunities, helping them gain valuable experience while serving communities.',
    // image: '/projects/cssg.jpg',
    technologies: ['React', 'TypeScript', 'Node.js', 'GraphQL'],
    client: 'Government of Canada'
  },
  {
    id: 'spindl',
    title: 'Spindl Platform',
    description: 'Comprehensive platform for managing digital advertising campaigns with advanced targeting and analytics capabilities.',
    // image: '/projects/spindl.jpg',
    technologies: ['React', 'TypeScript', 'AWS', 'Terraform'],
    client: 'Spindl'
  },
  {
    id: 'figma-exporter',
    title: 'Figma Exporter',
    description: 'Tool for automatically exporting design components from Figma and generating corresponding code, streamlining the design-to-development workflow.',
    // image: '/projects/figma-exporter.jpg',
    technologies: ['TypeScript', 'Figma API', 'React', 'Node.js']
  },
  {
    id: 'varicent-lms',
    title: 'Varicent LMS',
    description: 'Learning Management System for sales performance management software, enabling effective training and knowledge sharing for sales teams.',
    // image: '/projects/varicent-lms.jpg',
    technologies: ['React', 'TypeScript', 'Node.js'],
    client: 'Varicent'
  },
  {
    id: 'sinapi-aba',
    title: 'Sinapi Aba App',
    description: 'Mobile application for a microfinance institution, providing digital financial services to underserved communities in developing countries.',
    // image: '/projects/sinapi-aba.jpg',
    technologies: ['React Native', 'TypeScript', 'Node.js'],
    client: 'Sinapi Aba'
  },
  {
    id: 'canlease',
    title: 'Canlease Platform',
    description: 'Digital platform streamlining the vehicle leasing process for Canadian consumers and businesses with automated approvals and document management.',
    // image: '/projects/canlease.jpg',
    technologies: ['React', 'TypeScript', 'Node.js'],
    client: 'Canlease'
  },
  {
    id: 'suppli',
    title: 'Suppli',
    description: 'Sustainable reusable container system for food delivery services, reducing single-use plastic waste in the restaurant industry.',
    // image: '/projects/suppli.jpg',
    technologies: ['React Native', 'TypeScript', 'Node.js'],
    client: 'Suppli'
  },
  {
    id: 'vivid-seats',
    title: 'Vivid Seats Capital One Integration',
    description: 'Integration between Vivid Seats ticketing platform and Capital One banking services, providing special offers and seamless purchasing for cardholders.',
    // image: '/projects/vivid-seats.jpg',
    technologies: ['React', 'TypeScript', 'GraphQL'],
    client: 'Vivid Seats & Capital One'
  },
  {
    id: 'koru-mindfulness',
    title: 'Koru Mindfulness',
    description: 'Digital platform for mindfulness and meditation training with course management, progress tracking, and guided session features.',
    // image: '/projects/koru.jpg',
    technologies: ['React Native', 'TypeScript', 'Node.js'],
    client: 'Koru Mindfulness'
  },
  {
    id: 'myrogers',
    title: 'MyRogers App',
    description: 'Mobile application allowing Rogers customers to manage their accounts, view usage, pay bills, and access support services.',
    // image: '/projects/myrogers.jpg',
    technologies: ['Kotlin', 'Java', 'Dagger2', 'RxJava'],
    client: 'Rogers'
  },
  {
    id: 'fido-account',
    title: 'Fido My Account',
    description: 'Mobile application providing Fido customers with account management capabilities, service controls, and support features.',
    // image: '/projects/fido.jpg',
    technologies: ['Kotlin', 'Java', 'Dagger2', 'RxJava'],
    client: 'Fido'
  }
];

export const projectsIntro = 'Throughout my career, I\'ve led the development of various impactful projects across different industries. Here are some of the key projects I\'ve worked on.';