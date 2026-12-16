import type { APIContext } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { ogPages, type OgPage } from '../../lib/og-pages';
import { SITE } from '../../site.config';

// Open Graph cards, rendered at build time in the board's own language.

export async function getStaticPaths() {
  const pages = await ogPages();
  return pages.map((page) => ({ params: { key: page.key }, props: { page } }));
}

const fontDir = join(process.cwd(), 'node_modules/@fontsource');
const fonts = Promise.all([
  readFile(join(fontDir, 'barlow-condensed/files/barlow-condensed-latin-600-normal.woff')),
  readFile(join(fontDir, 'barlow-condensed/files/barlow-condensed-latin-700-normal.woff')),
  readFile(join(fontDir, 'barlow/files/barlow-latin-400-normal.woff')),
]);

type Node = { type: string; props: Record<string, unknown> & { children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

function card(page: OgPage): Node {
  const long = page.title.length > 28;
  return h(
    'div',
    {
      width: '1200px',
      height: '630px',
      display: 'flex',
      flexDirection: 'column',
      background: '#0b1d3a',
      color: '#f4f1e8',
      fontFamily: 'Barlow Condensed',
    },
    [
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 64px',
          height: '112px',
          background: '#071429',
          borderBottom: '2px solid #34548a',
        },
        [
          h('div', { display: 'flex', alignItems: 'center', gap: '20px' }, [
            h(
              'div',
              {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '64px',
                height: '64px',
                background: '#f2b705',
                color: '#071429',
                borderRadius: '6px',
                fontSize: '32px',
                fontWeight: 700,
              },
              'MK',
            ),
            h('div', { fontSize: '36px', fontWeight: 600, letterSpacing: '1.5px' }, SITE.name.toUpperCase()),
          ]),
          h(
            'div',
            {
              display: 'flex',
              padding: '6px 18px',
              background: '#f4f1e8',
              color: '#0b1d3a',
              borderRadius: '4px',
              fontSize: '30px',
              fontWeight: 600,
              letterSpacing: '2px',
            },
            page.platform.toUpperCase(),
          ),
        ],
      ),
      h(
        'div',
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          flexGrow: 1,
          padding: '0 64px',
        },
        [
          h(
            'div',
            {
              fontSize: long ? '84px' : '118px',
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: '-0.5px',
              textTransform: 'uppercase',
            },
            page.title,
          ),
          h(
            'div',
            {
              marginTop: '28px',
              fontSize: '40px',
              fontWeight: 600,
              color: '#f2b705',
              letterSpacing: '1px',
              textTransform: 'uppercase',
            },
            page.line,
          ),
        ],
      ),
      h('div', { display: 'flex', height: '14px', background: '#f2b705' }),
    ],
  );
}

export async function GET({ props }: APIContext) {
  const [cond600, cond700, body400] = await fonts;
  const svg = await satori(card((props as { page: OgPage }).page) as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Barlow Condensed', data: cond600, weight: 600, style: 'normal' },
      { name: 'Barlow Condensed', data: cond700, weight: 700, style: 'normal' },
      { name: 'Barlow', data: body400, weight: 400, style: 'normal' },
    ],
  });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
