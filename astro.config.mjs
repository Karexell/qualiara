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
  redirects: {
    '/research/qual-2026-001': '/research/r-i',
    '/research/qual-2026-002': '/research/r-ii',
    '/research/qual-2026-003': '/research/r-iii',
    '/research/qual-2026-004': '/research/r-iv',
    '/research/qual-2026-001.bib': '/research/r-i.bib',
    '/research/qual-2026-002.bib': '/research/r-ii.bib',
    '/research/qual-2026-003.bib': '/research/r-iii.bib',
    '/research/qual-2026-004.bib': '/research/r-iv.bib',
    '/essays/qual-essay-001': '/essays/e-i',
    '/essays/essay-002': '/essays/e-ii',
    '/essays/essay-003': '/essays/e-iii',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    rehypePlugins: [rehypeSlug, rehypeMarginalia],
  },
});
