import type { APIRoute } from 'astro';

// Netlify pregledi (deploy preview / branch deploy) se ne indeksiraju.
const isProd = !process.env.CONTEXT || process.env.CONTEXT === 'production';

export const GET: APIRoute = ({ site }) => {
  const body = isProd
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
