// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// One switch for the canonical origin. When the custom domain is live,
// set SITE_URL in Vercel (or change the fallback) and every canonical,
// sitemap entry, OG URL and JSON-LD id follows.
const site = process.env.SITE_URL ?? 'https://mohid-khanzada.vercel.app';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
