import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../consts';

export const prerender = true;

export async function GET(context: APIContext) {
  const site = (context.site ?? new URL('https://qualiara.org')).toString().replace(/\/$/, '');
  const [papers, essays] = await Promise.all([
    getCollection('papers'),
    getCollection('essays'),
  ]);

  papers.sort((a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf());
  essays.sort((a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf());

  const lines: string[] = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.tagline}. ${SITE.description}`,
    '',
    `License: ${SITE.license} (${SITE.licenseUrl})`,
    `Canonical URL: ${site}`,
    '',
    '## Core Pages',
    `- [Manifesto](${site}/manifesto): Foundational principles and epistemological goals.`,
    `- [Research Archive](${site}/research): Curated open-access papers with Qualiara editorial framing.`,
    `- [Essays](${site}/essays): Original long-form essays and primers.`,
    `- [Topics](${site}/topics): Cross-referenced thematic dossiers.`,
    `- [About & Open Science](${site}/about): Editorial standards and citation guide.`,
    `- [RSS Feed](${site}/rss.xml): Syndicated feed of papers and essays.`,
    '',
    '## Curated Research Papers',
    ...papers.map(
      (p) =>
        `- [${p.data.qualId}: ${p.data.title}](${site}/research/${p.id}) (BibTeX: ${site}/research/${p.id}.bib) · ${p.data.source}, ${p.data.publishedDate.toISOString().slice(0, 10)}`,
    ),
    '',
    '## Essays',
    ...essays.map(
      (e) =>
        `- [${e.data.qualId}: ${e.data.title}](${site}/essays/${e.id}) · ${e.data.category}, ${e.data.publishedDate.toISOString().slice(0, 10)}`,
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
