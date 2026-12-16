import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../site.config';

export async function GET(context: APIContext) {
  const [writing, lab] = await Promise.all([getCollection('writing'), getCollection('lab')]);
  const items = [
    ...writing.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.published,
      link: `/writing/${p.id}/`,
    })),
    ...lab
      .filter((e) => e.data.status !== 'scheduled')
      .map((e) => ({
        title: `${e.data.code}: ${e.data.title}`,
        description: e.data.hypothesis,
        pubDate: e.data.started,
        link: `/lab/${e.id}/`,
      })),
  ].sort((a, b) => +b.pubDate - +a.pubDate);

  return rss({
    title: `${SITE.name}: writing and SEO lab`,
    description: SITE.description,
    site: context.site!,
    items,
    customData: '<language>en-au</language>',
  });
}
