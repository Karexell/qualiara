import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import rehypeSlug from 'rehype-slug';
import rehypeMarginalia from './src/plugins/rehype-marginalia.js';

// NOTE: update `site` before deploying — it drives absolute URLs in the RSS feed and sitemap.
export default defineConfig({
  site: 'https://qualiara.org',
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    rehypePlugins: [rehypeSlug, rehypeMarginalia],
  },
});
