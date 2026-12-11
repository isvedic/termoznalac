// Slika za dijeljenje (1200×630) za svaki post, generira se pri buildu.
import type { APIRoute } from 'astro';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getPosts, formatDate, type Post } from '../../lib';

const require = createRequire(import.meta.url);
const font = (p: string) => readFileSync(require.resolve(p));
const fonts = [
  { name: 'Serif', weight: 600 as const, data: font('@fontsource/source-serif-4/files/source-serif-4-latin-600-normal.woff') },
  { name: 'SerifExt', weight: 600 as const, data: font('@fontsource/source-serif-4/files/source-serif-4-latin-ext-600-normal.woff') },
  { name: 'Mono', weight: 400 as const, data: font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff') },
  { name: 'MonoExt', weight: 400 as const, data: font('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-ext-400-normal.woff') },
];

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

// mali pomoćnik umjesto JSX-a
const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as { post: Post };
  const title = post.data.title;
  const size = title.length > 60 ? 64 : title.length > 40 ? 76 : 92;

  // termometar bez obruba: plava kuglica, tekućina od plave prema crvenoj (isto kao favicon.svg)
  const stop = (offset: string, color: string) => ({ type: 'stop', props: { offset, 'stop-color': color } });
  const thermo = {
    type: 'svg',
    props: {
      width: 120, height: 280, viewBox: '0 0 32 32', preserveAspectRatio: 'xMidYMid meet',
      children: [
        { type: 'defs', props: { children: { type: 'linearGradient', props: { id: 'g', x1: '0', y1: '1', x2: '0', y2: '0', children: [
          stop('0', '#2f6fb3'), stop('.2', '#5aa0c8'), stop('.4', '#e8c547'), stop('.6', '#e8833a'), stop('.78', '#c93c1a'), stop('1', '#c93c1a'),
        ] } } } },
        { type: 'rect', props: { x: '12', y: '1.5', width: '8', height: '25', rx: '4', fill: 'url(#g)' } },
        { type: 'circle', props: { cx: '16', cy: '25', r: '6', fill: '#2f6fb3' } },
      ],
    },
  };

  const tree = h('div', { width: 1200, height: 630, display: 'flex', flexDirection: 'column', background: '#f7f4ee', color: '#1f1c18' }, [
    h('div', { height: 14, width: '100%', backgroundImage: 'linear-gradient(90deg, #2f6fb3 0%, #5aa0c8 28%, #e8c547 55%, #e8833a 78%, #c93c1a 100%)' }),
    h('div', { display: 'flex', flex: 1, padding: '64px 88px 56px', justifyContent: 'space-between' }, [
      h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 900 }, [
        h('div', { display: 'flex', fontFamily: 'Mono, MonoExt', fontSize: 28, color: '#5a544b' }, 'TermoZnalac · za bolje grijanje'),
        h('div', { display: 'flex', fontFamily: 'Serif, SerifExt', fontWeight: 600, fontSize: size, lineHeight: 1.12, letterSpacing: -1.5 }, title),
        h('div', { display: 'flex', fontFamily: 'Mono, MonoExt', fontSize: 26, color: '#5a544b' },
          [formatDate(post.data.date), ...post.data.tags.slice(0, 2)].join('  ·  ')),
      ]),
      h('div', { display: 'flex', alignItems: 'center' }, thermo),
    ]),
  ]);

  const svg = await satori(tree as any, { width: 1200, height: 630, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
