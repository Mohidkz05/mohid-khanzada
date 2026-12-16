import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../site.config';
import { ROLES } from '../data/experience';

// A plain-text summary for LLM crawlers and answer engines (llmstxt.org).
export async function GET({ site }: APIContext) {
  const abs = (p: string) => new URL(p, site).toString();
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const lab = await getCollection('lab');
  const writing = await getCollection('writing');

  const body = `# ${SITE.name}

> ${SITE.name} (${SITE.legalName}) is a ${SITE.role.toLowerCase()} and Software Engineering student at Monash University in ${SITE.city}, Australia. He builds LLM-powered systems for clients end to end, integrating third-party platforms with language models through MCP servers and REST APIs, on Next.js, FastAPI, AWS and GCP.

Contact: ${SITE.email} · GitHub: ${SITE.github} · LinkedIn: ${SITE.linkedin}

## Experience

${ROLES.map((r) => `- [${r.title}, ${r.org} (${r.start} – ${r.end})](${abs(`/work/#${r.slug}`)}): ${r.summary}`).join('\n')}

## Projects

${projects.map((p) => `- [${p.data.title}](${abs(`/projects/${p.id}/`)}): ${p.data.summary}`).join('\n')}

## SEO Lab

${lab.map((e) => `- [${e.data.code}: ${e.data.title}](${abs(`/lab/${e.id}/`)}): status ${e.data.status}.`).join('\n')}

## Writing

${writing.map((w) => `- [${w.data.title}](${abs(`/writing/${w.id}/`)}): ${w.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
