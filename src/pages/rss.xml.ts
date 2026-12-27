import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';

export const prerender = true;

export async function GET(context: APIContext) {
  const [papers, essays] = await Promise.all([
    getCollection('papers'),
    getCollection('essays'),
  ]);

  const items = [
    ...papers.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.publishedDate,
      link: `/research/${entry.id}`,
      description: entry.data.abstract,
      categories: entry.data.tags,
    })),
    ...essays.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.publishedDate,
      link: `/essays/${entry.id}`,
      description: entry.data.excerpt,
      categories: [entry.data.category],
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.name} | Research & Essays`,
    description: SITE.description,
    site: context.site ?? 'https://qualiara.org',
    items,
    customData: `<language>en-us</language>`,
  });
}
