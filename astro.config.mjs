import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages is the default. For Cloudflare set SITE_URL and BASE_PATH=/.
export default defineConfig({
  site: process.env.SITE_URL || 'https://anuragtyagi-si.github.io',
  base: process.env.BASE_PATH || '/udasina-foundation-website',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap({ filter: page => !/\/404\/?$/.test(page) })],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
