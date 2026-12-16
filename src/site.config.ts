export const SITE = {
  name: 'Mohid Khanzada',
  legalName: 'Muhammad Mohid Khanzada',
  role: 'Forward Deployed Engineer',
  tagline: 'I ship LLM systems for real clients, end to end: discovery, integration, deployment.',
  description:
    'Mohid Khanzada is a forward deployed engineer in Melbourne building LLM-powered systems, MCP integrations and full-stack apps on Next.js, FastAPI, AWS and GCP.',
  locale: 'en_AU',
  city: 'Melbourne',
  region: 'VIC',
  country: 'AU',
  timeZone: 'Australia/Melbourne',
  email: 'mohidkhanzada@gmail.com',
  github: 'https://github.com/Mohidkz05',
  linkedin: 'https://www.linkedin.com/in/muhammad-mohid-khanzada-b67925279/',
  university: { name: 'Monash University', url: 'https://www.monash.edu' },
} as const;

export const NAV = [
  { href: '/', label: 'Departures' },
  { href: '/work/', label: 'Work' },
  { href: '/projects/', label: 'Projects' },
  { href: '/lab/', label: 'SEO Lab' },
  { href: '/writing/', label: 'Writing' },
  { href: '/about/', label: 'About' },
] as const;
