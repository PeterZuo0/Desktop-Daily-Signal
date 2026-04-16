import type { RawNewsRecord } from '../../types/news';

export function createSeedRecords(): RawNewsRecord[] {
  return [
    {
      id: 'verge-ai-chip',
      sourceId: 'the-verge',
      sourceName: 'The Verge',
      sourceType: 'rss',
      title: 'AI chipmakers race toward the next desktop inference wave',
      summary:
        'Chip designers are leaning harder into desktop-class inference hardware as AI experiences move from cloud demos into daily local workflows.',
      url: 'https://example.com/ai-chipmakers',
      imageUrl:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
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
        'Open-weight models are shifting the economics of local agents, sidecar copilots, and offline technical workflows.',
      url: 'https://example.com/open-models',
      imageUrl:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80',
      publishedAt: '2026-04-16T07:45:00.000Z',
      fetchedAt: '2026-04-16T07:50:00.000Z',
      sourcePriority: 5,
    },
    {
      id: 'techcrunch-startup-stack',
      sourceId: 'techcrunch',
      sourceName: 'TechCrunch',
      sourceType: 'rss',
      title:
        'Developer tool startups push more local-first workflows into the desktop',
      summary:
        'Founders are packaging increasingly polished local environments for AI coding, observability, and product research.',
      url: 'https://example.com/local-first-tools',
      imageUrl:
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
      publishedAt: '2026-04-16T06:20:00.000Z',
      fetchedAt: '2026-04-16T06:24:00.000Z',
      sourcePriority: 4,
    },
    {
      id: 'mit-robotics',
      sourceId: 'mit-news',
      sourceName: 'MIT News',
      sourceType: 'rss',
      title: 'New robotics benchmarks make small multimodal models more useful',
      summary:
        'Research teams are packaging smaller multimodal systems with stronger evaluation so local robotics stacks can iterate faster.',
      url: 'https://example.com/robotics-benchmarks',
      imageUrl:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80',
      publishedAt: '2026-04-16T05:40:00.000Z',
      fetchedAt: '2026-04-16T05:44:00.000Z',
      sourcePriority: 3,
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
