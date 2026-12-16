import type { APIContext } from 'astro';

// Everything is public, including to AI crawlers: being cited by answer
// engines is one of the lab's experiments (EXP-003).
export function GET({ site }: APIContext) {
  const body = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap-index.xml', site)}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
