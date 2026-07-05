export type SkillGroup = {
  title: string;
  icon: string;
  skills: string[];
};

export const skills: Record<string, string[]> = {
  MachineLearning: [
    'RAG', 'AI Agents', 'MCP', 'Prompt Engineering', 'Anthropic', 'OpenAI', 'Gemini', 'Mistral', 'LangChain'
  ],
  Frontend: [
    'React', 'Angular', 'HTML', 'CSS', 'SCSS', 'Bootstrap', 'MUI', 'Next.js', 'Gatsby', 'MobX', 'Redux'
  ],
  Mobile: [
    'Android', 'iOS', 'React Native', 'BlackBerry 10', 'FireTV'
  ],
  Languages: [
    'JavaScript', 'TypeScript', 'Kotlin', 'Swift', 'Java', 'Objective-C', 'Python'
  ],
  Databases: [
    'PostgreSQL', 'Redis', 'MySQL', 'MongoDB'
  ],
  Backend: [
    'Node.js', 'Express', 'Flask', 'Spring', 'TypeORM', 'Knex', 'Celery', 'GraphQL',
  ],
  Testing: [
    'Jest', 'Vitest', 'Playwright', 'Selenium', 'Robot', 'Appium', 'JUnit', 'Cypress'
  ],
  Tools: [
    'Webpack', 
    'Vite', 
    'Maven', 
    'Gradle', 
    'Storybook', 
    'Docker', 
    'Babel', 
    'Terraform', 
    'Ansible', 
    'Kubernetes',
    'Sentry',
    'OpenTelemetry',
    'OpenAPI',
    'AWS',
    'Azure'
  ]
};

export const skillGroupsWithIcons: SkillGroup[] = [
  {
    title: 'ML/LLM/Agents',
    icon: 'sparkles',
    skills: skills.MachineLearning
  },
  {
    title: 'Frontend',
    icon: 'browser',
    skills: skills.Frontend
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: skills.Backend
  },
  {
    title: 'Mobile & TV',
    icon: 'mobile',
    skills: skills.Mobile
  },
  {
    title: 'Languages',
    icon: 'code',
    skills: skills.Languages
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: skills.Databases
  },
  {
    title: 'Testing',
    icon: 'test',
    skills: skills.Testing
  },
  {
    title: 'DevOps & Tools',
    icon: 'cloud',
    skills: skills.Tools
  }
];