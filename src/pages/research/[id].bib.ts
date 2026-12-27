import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';

export const prerender = true;

export const getStaticPaths = (async () => {
  const papers = await getCollection('papers');
  return papers.map((entry) => ({
    params: { id: entry.id },
    props: { entry },
  }));
}) satisfies GetStaticPaths;

function escapeBibtex(value: string): string {
  return value.replace(/[{}]/g, '').replace(/\\/g, '');
}

export const GET: APIRoute = ({ props, site }) => {
  const { entry } = props as { entry: Awaited<ReturnType<typeof getCollection<'papers'>>>[number] };
  const { data } = entry;
  const year = data.publishedDate.getUTCFullYear();
  const key = entry.id.replace(/[^a-zA-Z0-9]+/g, '');
  const baseUrl = (site ?? new URL('https://qualiara.org')).toString().replace(/\/$/, '');
  const authorField = data.authors.map(escapeBibtex).join(' and ');
  const lines = [
    `@article{qualiara_${key},`,
    `  title        = {${escapeBibtex(data.title)}},`,
    `  author       = {${authorField}},`,
    `  year         = {${year}},`,
    `  publisher    = {${escapeBibtex(data.source)}},`,
    data.doi ? `  doi          = {${escapeBibtex(data.doi)}},` : null,
    `  url          = {${data.sourceUrl}},`,
    `  note         = {Curated by Qualiara (${data.qualId}): ${baseUrl}/research/${entry.id}}`,
    `}`,
    '',
  ].filter((line): line is string => line !== null);

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'application/x-bibtex; charset=utf-8',
      'Content-Disposition': `attachment; filename="${entry.id}.bib"`,
    },
  });
};
