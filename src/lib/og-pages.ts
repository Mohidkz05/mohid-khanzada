import { getCollection } from 'astro:content';
import { SITE } from '../site.config';

export type OgPage = { key: string; title: string; line: string; platform: string };

export async function ogPages(): Promise<OgPage[]> {
  const [projects, lab, writing] = await Promise.all([
    getCollection('projects'),
    getCollection('lab'),
    getCollection('writing'),
  ]);

  return [
    { key: 'home', title: SITE.name, line: SITE.role + ' · Melbourne', platform: 'Departures' },
    { key: 'work', title: 'Work', line: 'Roles, clients and what shipped', platform: 'Work' },
    { key: 'projects', title: 'Projects', line: 'AI systems, tools and apps', platform: 'Projects' },
    { key: 'lab', title: 'SEO Lab', line: 'Dated experiments on this site', platform: 'SEO Lab' },
    { key: 'writing', title: 'Writing', line: 'Notes from building and testing', platform: 'Writing' },
    { key: 'about', title: 'About', line: SITE.role + ' · Monash University', platform: 'About' },
    ...projects.map((p) => ({
      key: `projects--${p.id}`,
      title: p.data.title,
      line: p.data.stack.slice(0, 4).join(' · '),
      platform: 'Projects',
    })),
    ...lab.map((e) => ({
      key: `lab--${e.id}`,
      title: `${e.data.code}: ${e.data.title}`,
      line: `Status: ${e.data.status}`,
      platform: 'SEO Lab',
    })),
    ...writing.map((w) => ({
      key: `writing--${w.id}`,
      title: w.data.title,
      line: SITE.name,
      platform: 'Writing',
    })),
  ];
}
