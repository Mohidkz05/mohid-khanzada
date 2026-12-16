export type Role = {
  slug: string;
  title: string;
  org: string;
  orgUrl?: string;
  place: string;
  start: string;
  end: string;
  /** Shown in the Time column of the board. */
  time: string;
  status: 'arrived' | 'running';
  summary: string;
  stops: string[];
  stack: string[];
};

export const ROLES: Role[] = [
  {
    slug: 'appliers-ai',
    title: 'Forward Deployed Engineer',
    org: 'Appliers AI',
    place: 'Melbourne · Casual',
    start: 'Jul 2026',
    end: 'Nov 2026',
    time: '2026',
    status: 'arrived',
    summary:
      'Owned client projects end to end: discovery, solution design, build and testing, delivering full-stack LLM-integrated applications.',
    stops: [
      'Ran discovery directly with 3 clients, turning business concerns into technical requirements.',
      'Designed and shipped a monthly billing system (React, FastAPI, Cloud Run, Cloud Scheduler) that combines ShipHero orders, uploaded freight sheets and LLM-interpreted Slack notes into traceable invoices, catching costly errors in the manual process.',
      'Built an internal CRM (Next.js, FastAPI) on Granola meeting data that automates project tracking and reporting, saving 10+ hours of admin a week.',
      'Integrated Slack, Granola, Figma, Miro, Canva, Adobe and ShipHero through MCP servers and REST APIs, shipping each as a product feature for LLM workflows.',
      'Built the company marketing website and produced product demo videos in-house.',
    ],
    stack: ['Next.js', 'React', 'FastAPI', 'GCP Cloud Run', 'AWS', 'MCP'],
  },
  {
    slug: 'lifeblood',
    title: 'Software Engineering Intern',
    org: 'Australian Red Cross Lifeblood',
    orgUrl: 'https://www.lifeblood.com.au',
    place: 'AI & Digital Innovations · Melbourne',
    start: 'Feb 2026',
    end: 'Jul 2026',
    time: '2026',
    status: 'arrived',
    summary:
      'Owned the frontend of Vena, an internal LLM document-querying platform, and helped bring Claude into the organisation through AWS Bedrock.',
    stops: [
      'Built Vena’s modular React and Tailwind UI with light and dark theming, plus a white-labelling interface the UI team uses to rebrand the app without a developer.',
      'Among the first in the organisation to operationalise Claude via AWS Bedrock; wrote the team’s reference setup guide.',
      'Contributed to the AWS architecture (ECS Fargate, S3, DynamoDB) and the Confluence and SharePoint data connectors.',
      'Ran internal bootcamps teaching non-technical staff to build their own solutions with Copilot Studio and Power Automate.',
    ],
    stack: ['React', 'Tailwind', 'AWS Bedrock', 'ECS Fargate', 'DynamoDB'],
  },
  {
    slug: 'monash-cav',
    title: 'Developer',
    org: 'Monash Connected Autonomous Vehicles',
    place: 'Melbourne',
    start: '2024',
    end: '2025',
    time: '2024',
    status: 'arrived',
    summary: 'Planning and behaviour algorithms for autonomous agents in an 8-person student team.',
    stops: [
      'Developed planning and behaviour algorithms for autonomous agents in SUMO and CARLA simulations.',
      'Automated the Docker-based environment setup, cutting onboarding time by about 40%.',
      'Worked through Git and GitLab workflows with code review.',
    ],
    stack: ['Python', 'CARLA', 'SUMO', 'Docker'],
  },
  {
    slug: 'prestige-education',
    title: 'Tutor',
    org: 'Prestige Education',
    place: 'Melbourne',
    start: '2023',
    end: '2026',
    time: '2023',
    status: 'arrived',
    summary: 'Tutored 10+ students weekly with targeted revision plans.',
    stops: ['Lifted average student performance by 15–20% through targeted revision plans.'],
    stack: [],
  },
];

export const EDUCATION = [
  {
    name: 'Monash University',
    detail: 'Bachelor of Software Engineering · WAM 77.17',
    time: '2023 – 2027',
    place: 'Clayton, Melbourne',
  },
  {
    name: 'Sirius College',
    detail: 'VCE · ATAR 96.80 · Dux',
    time: '2021 – 2023',
    place: 'Melbourne',
  },
];
