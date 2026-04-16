import type { NewsItem } from '../../types/news';
import type { SavedArticle } from '../../types/saved';

const entityMap: Record<string, string[]> = {
  'verge-ai-chip': ['NVIDIA', 'AMD', 'Desktop AI'],
  'ars-open-models': ['OpenAI', 'Anthropic', 'Open models'],
  'techcrunch-startup-stack': ['Developer tools', 'Local-first', 'Startups'],
  'mit-robotics': ['Robotics', 'Multimodal models', 'Benchmarks'],
};

export function buildSavedArticle(item: NewsItem): SavedArticle {
  return {
    id: `saved-${item.id}`,
    newsItemId: item.id,
    title: item.title,
    sourceName: item.sourceName,
    url: item.url,
    publishedAt: item.publishedAt,
    savedAt: new Date().toISOString(),
    interestId: item.interestId,
    summary: item.summary,
    extractedText: `${item.summary} ${item.title} remains available from ${item.sourceName} at ${item.url}.`,
    entities: entityMap[item.id] ?? ['Technology'],
  };
}
