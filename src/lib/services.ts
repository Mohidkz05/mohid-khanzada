import { getCollection } from 'astro:content';
import { ROLES } from '../data/experience';
import type { Service } from '../components/Board.astro';
import { formatDate } from './urls';

export async function projectServices(): Promise<Service[]> {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  return projects.map((p) => ({
    time: p.data.year,
    service: p.data.title,
    operator: p.data.stack.slice(0, 3).join(' · '),
    destination: p.data.summary,
    platform: p.data.category,
    status: p.data.status,
    href: `/projects/${p.id}/`,
  }));
}

export function roleServices(): Service[] {
  return ROLES.map((r) => ({
    time: r.time,
    service: r.org,
    operator: r.title,
    destination: r.summary,
    platform: 'Work',
    status: r.status,
    href: `/work/#${r.slug}`,
  }));
}

export async function labServices(): Promise<Service[]> {
  // A departures board runs in time order.
  const lab = (await getCollection('lab')).sort((a, b) => +a.data.started - +b.data.started);
  return lab.map((e) => ({
    time: formatDate(e.data.started).replace(/ \d{4}$/, ''),
    service: e.data.title,
    operator: e.data.code,
    destination: e.data.hypothesis,
    platform: 'Lab',
    status: e.data.status,
    href: `/lab/${e.id}/`,
  }));
}
