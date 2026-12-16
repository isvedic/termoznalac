// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Glavna adresa stranice (može se nadjačati varijablom SITE_URL na Netlifyju).
const SITE = process.env.SITE_URL || 'https://termoznalac.com';

export default defineConfig({
  site: SITE,
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
