import { apiSources } from './api/sources';
import { readCachedDigest, writeCachedDigest } from './cache';
import { deduplicateNewsItems } from './deduplication';
import { normalizeRecords } from './normalization';
import { rankNewsItems } from './ranking';
import { rssSources } from './rss/sources';
import type { DashboardDigest, RawNewsRecord } from '../types/news';

function createSeedRecords(): RawNewsRecord[] {
  return [
    {
      id: 'verge-ai-chip',
      sourceId: 'the-verge',
      sourceName: 'The Verge',
      sourceType: 'rss',
      title: 'AI chipmakers race toward the next desktop inference wave',
      summary:
        'A placeholder lead story representing how the dashboard will display the most important tech headlines.',
      url: 'https://example.com/ai-chipmakers',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
      publishedAt: '2026-04-16T08:10:00.000Z',
      fetchedAt: '2026-04-16T08:15:00.000Z',
      sourcePriority: 4,
    },
    {
      id: 'ars-open-models',
      sourceId: 'arstechnica',
      sourceName: 'Ars Technica',
      sourceType: 'rss',
      title: 'Open models are reshaping how developers ship desktop AI tools',
      summary:
        'This placeholder card stands in for deeper stories that will later come from curated feeds and local ranking.',
      url: 'https://example.com/open-models',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
      publishedAt: '2026-04-16T07:45:00.000Z',
      fetchedAt: '2026-04-16T07:50:00.000Z',
      sourcePriority: 5,
    },
    {
      id: 'techcrunch-startup-stack',
      sourceId: 'techcrunch',
      sourceName: 'TechCrunch',
      sourceType: 'rss',
      title: 'Developer tool startups push more local-first workflows into the desktop',
      summary:
        'Another seed card for the future digest stream, used now to validate layout and shared story typing.',
      url: 'https://example.com/local-first-tools',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
      publishedAt: '2026-04-16T06:20:00.000Z',
      fetchedAt: '2026-04-16T06:24:00.000Z',
      sourcePriority: 4,
    },
    {
      id: 'api-duplicate-open-models',
      sourceId: 'news-api-fallback',
      sourceName: 'Fallback API',
      sourceType: 'api',
      title: 'Open models are reshaping how developers ship desktop AI tools',
      summary:
        'A duplicate placeholder item from the API path so the deduplication stub already has a realistic shape.',
      url: 'https://example.com/open-models',
      imageUrl: undefined,
      publishedAt: '2026-04-16T07:46:00.000Z',
      fetchedAt: '2026-04-16T07:51:00.000Z',
      sourcePriority: 2,
    },
  ];
}

export function buildDashboardDigest(): DashboardDigest {
  const cachedDigest = readCachedDigest();

  if (cachedDigest) {
    return cachedDigest;
  }

  const normalizedStories = normalizeRecords(createSeedRecords());
  const deduplicatedStories = deduplicateNewsItems(normalizedStories);
  const rankedStories = rankNewsItems(deduplicatedStories);

  const digest: DashboardDigest = {
    generatedAt: new Date().toISOString(),
    freshnessLabel: 'Static preview',
    sourceCount: rssSources.length + apiSources.length,
    storyCount: rankedStories.length,
    items: rankedStories,
  };

  writeCachedDigest(digest);

  return digest;
}
