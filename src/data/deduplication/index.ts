import type { NewsItem } from '../../types/news';

export function deduplicateNewsItems(items: NewsItem[]): NewsItem[] {
  const deduplicated = new Map<string, NewsItem>();

  for (const item of items) {
    const existing = deduplicated.get(item.url);

    if (!existing) {
      deduplicated.set(item.url, item);
      continue;
    }

    deduplicated.set(item.url, {
      ...existing,
      duplicateCount: existing.duplicateCount + 1,
      score: Math.max(existing.score, item.score),
    });
  }

  return Array.from(deduplicated.values());
}
