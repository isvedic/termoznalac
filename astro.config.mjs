// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Kad kupimo domenu, promijeniti SITE (ili postaviti varijablu SITE_URL na Netlifyju).
const SITE = process.env.SITE_URL || 'https://termoznalac.netlify.app';

export default defineConfig({
  site: SITE,
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
});
