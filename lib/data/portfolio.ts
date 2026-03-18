export const personalInfo = {
  name: 'Cleopas Tawanda Wangayi',
  shortName: 'Cleopas Wangayi',
  title: 'Senior Frontend Engineer',
  tagline: 'Crafting interfaces.',
  description: 'Building scalable, high-performance web applications with React and TypeScript. Specialized in complex data visualization, dashboards, and enterprise-grade SaaS products.',
  location: 'Harare, Zimbabwe',
  email: 'watacle@icloud.com',
  phone: '+263 788 430 448',
  availability: 'Available for freelance',
} as const

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/watacle28',
    handle: '@watacle28',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/cleopas-tawanda-wangayi-103a93109',
    handle: 'Cleopas Wangayi',
  },
  {
    name: 'Portfolio',
    url: 'https://cwangayi.netlify.app',
    handle: 'cwangayi.netlify.app',
  },
] as const

export const skills = {
  frontend: [
    'React (Advanced)',
    'TypeScript',
    'JavaScript (ES6+)',
    'Tailwind CSS',
    'ShadCN',
  ],
  architecture: [
    'Scalable Architecture',
    'API Integration (REST)',
    'Performance Optimization',
    'Component Design Systems',
  ],
  tools: [
    'Git',
    'CI/CD',
    'Atlassian Ecosystem',
    'Analytics (Segment)',
  ],
  stateManagement: [
    'React Query',
    'Context API',
  ],
} as const

export const experience = [
  {
    role: 'Senior Frontend Developer',
    company: 'Tempo Software',
    type: 'Contract',
    period: '2024 – 2026',
    description: 'Built and enhanced advanced charting and analytics applications used in production environments.',
    highlights: [
      'Led UI/UX redesigns, improving usability and performance',
      'Developed scalable frontend architecture for handling large datasets',
      'Collaborated with cross-functional teams to define and deliver product features',
      'Focused on performance tuning and efficient rendering for complex visualizations',
    ],
    technologies: ['React', 'TypeScript', 'Data Visualization', 'Performance'],
  },
  {
    role: 'Frontend Developer',
    company: 'Quirk',
    type: 'Atlassian Marketplace Vendor',
    period: '2024 – 2026',
    description: 'Redesigned and migrated a production app from Connect to Forge architecture.',
    highlights: [
      'Delivered a full rebuild of a Data Center application using Java + React',
      'Built reusable UI components for cross-platform compatibility',
      'Improved maintainability and performance of legacy systems',
    ],
    technologies: ['React', 'Java', 'Forge', 'Atlassian'],
  },
] as const

export const projects = [
  {
    title: 'Advanced Jira Charting Application',
    description: 'Complex charting system for analytics and reporting with large dataset handling and real-time updates.',
    highlights: [
      'Designed and developed a complex charting system',
      'Handled large datasets and real-time updates efficiently',
      'Focused on performance and usability at scale',
    ],
    technologies: ['React', 'TypeScript', 'Charts', 'Jira'],
  },
  {
    title: 'Dependency Mapper',
    subtitle: 'Cloud & Data Center',
    description: 'Led frontend redesign and architecture improvements for dependency visualization.',
    highlights: [
      'Led frontend redesign and architecture improvements',
      'Rebuilt Data Center version from scratch',
      'Migrated Cloud version to a modern framework',
    ],
    technologies: ['React', 'Forge', 'Data Center', 'Cloud'],
  },
  {
    title: 'Custom Analytics Integration',
    description: 'Integrated Segment analytics into production apps for comprehensive event tracking.',
    highlights: [
      'Integrated Segment analytics into production apps',
      'Enabled event tracking and user behavior insights',
    ],
    technologies: ['Segment', 'Analytics', 'Tracking'],
  },
] as const

export const valueProposition = {
  intro: 'I help businesses:',
  services: [
    'Build fast, scalable React applications',
    'Turn complex ideas into clean, user-friendly interfaces',
    'Improve performance of existing apps',
    'Develop dashboards, admin panels, and SaaS products',
  ],
  benefits: [
    'Clean, maintainable code',
    'Strong communication',
    'Fast delivery without sacrificing quality',
  ],
} as const

export const navigation = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
] as const
