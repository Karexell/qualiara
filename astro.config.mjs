import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import rehypeMarginalia from './src/plugins/rehype-marginalia.js';

// NOTE: update `site` before deploying — it drives absolute URLs in the RSS feed and sitemap.
export default defineConfig({
  site: 'https://qualiara.org',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  trailingSlash: 'never',
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    rehypePlugins: [rehypeSlug, rehypeMarginalia],
  },
});
