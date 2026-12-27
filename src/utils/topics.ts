import type { CollectionEntry } from 'astro:content';

export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TopicBucket {
  slug: string;
  label: string;
  papers: CollectionEntry<'papers'>[];
  essays: CollectionEntry<'essays'>[];
  total: number;
}

/**
 * Matches curated papers by explicit `tags` and original essays by category
 * or thematic keywords so unified topic dossiers connect both archives without
 * altering existing essay frontmatter.
 */
const ESSAY_TOPIC_MATCHERS: Record<string, string[]> = {
  'philosophy-of-mind': ['mary', 'knowledge', 'qualia', 'phenomenology', 'mind', 'iit', 'integrated information'],
  'synthetic-qualia': ['qualia', 'synthetic', 'machine', 'ai', 'phenomenology'],
  'neuro-ai': ['integrated information', 'iit', 'brain', 'phi', 'vision', 'cortical'],
  'ai-alignment': ['machine', 'superintelligence', 'agent'],
  'open-science': [],
};

export function buildTopicBuckets(
  papers: CollectionEntry<'papers'>[],
  essays: CollectionEntry<'essays'>[],
): TopicBucket[] {
  const map = new Map<string, TopicBucket>();

  const ensure = (label: string): TopicBucket => {
    const slug = slugifyTag(label);
    let bucket = map.get(slug);
    if (!bucket) {
      bucket = { slug, label, papers: [], essays: [], total: 0 };
      map.set(slug, bucket);
    }
    return bucket;
  };

  for (const paper of papers) {
    for (const tag of paper.data.tags) {
      const bucket = ensure(tag);
      if (!bucket.papers.some((p) => p.id === paper.id)) {
        bucket.papers.push(paper);
      }
    }
  }

  // Ensure core institutional topic tags from the ticker always resolve.
  for (const coreTag of ['Philosophy of Mind', 'Neuro-AI', 'Synthetic Qualia', 'Open Science']) {
    ensure(coreTag);
  }

  for (const bucket of map.values()) {
    const keywords = ESSAY_TOPIC_MATCHERS[bucket.slug] ?? [];
    for (const essay of essays) {
      const categoryMatch = slugifyTag(essay.data.category) === bucket.slug;
      const hay = `${essay.data.title} ${essay.data.excerpt}`.toLowerCase();
      const keywordMatch = keywords.some((kw) => hay.includes(kw));
      if (categoryMatch || keywordMatch) {
        if (!bucket.essays.some((e) => e.id === essay.id)) {
          bucket.essays.push(essay);
        }
      }
    }
    bucket.total = bucket.papers.length + bucket.essays.length;
  }

  return Array.from(map.values())
    .filter((b) => b.total > 0 || ['philosophy-of-mind', 'neuro-ai', 'synthetic-qualia', 'open-science'].includes(b.slug))
    .sort((a, b) => b.total - a.total || a.label.localeCompare(b.label));
}
