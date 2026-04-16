import { describe, expect, it } from 'vitest';

import { buildDashboardDigest } from '../data';
import { deduplicateNewsItems } from '../data/deduplication';
import { normalizeRecords } from '../data/normalization';
import { rankNewsItems } from '../data/ranking';
import type { NewsItem, RawNewsRecord } from '../types/news';

describe('normalizeRecords', () => {
  it('maps raw source records into shared news items', () => {
    const records: RawNewsRecord[] = [
      {
        id: 'rss-1',
        sourceId: 'verge-rss',
        sourceName: 'The Verge',
        sourceType: 'rss',
        title: 'Chipmaker ships new AI hardware',
        summary: 'A placeholder record from the RSS normalization test.',
        url: 'https://example.com/ai-hardware',
        imageUrl: 'https://example.com/ai-hardware.png',
        publishedAt: '2026-04-16T06:30:00.000Z',
        fetchedAt: '2026-04-16T06:45:00.000Z',
        sourcePriority: 4
      }
    ];

    expect(normalizeRecords(records)).toEqual([
      expect.objectContaining({
        id: 'rss-1',
        title: 'Chipmaker ships new AI hardware',
        sourceName: 'The Verge',
        sourceType: 'rss',
        duplicateCount: 1,
        score: 40,
      })
    ]);
  });
});

describe('deduplicateNewsItems', () => {
  it('keeps a single item for duplicate URLs in the placeholder pipeline', () => {
    const items: NewsItem[] = [
      {
        id: 'item-1',
        title: 'Same story',
        summary: 'Primary copy',
        url: 'https://example.com/story',
        sourceName: 'Source A',
        sourceType: 'rss',
        publishedAt: '2026-04-16T06:30:00.000Z',
        fetchedAt: '2026-04-16T06:45:00.000Z',
        imageUrl: undefined,
        tags: ['ai'],
        score: 20,
        duplicateCount: 1,
        interestId: 'technology',
        readTimeMinutes: 4,
        saved: false,
      },
      {
        id: 'item-2',
        title: 'Same story elsewhere',
        summary: 'Secondary copy',
        url: 'https://example.com/story',
        sourceName: 'Source B',
        sourceType: 'api',
        publishedAt: '2026-04-16T06:35:00.000Z',
        fetchedAt: '2026-04-16T06:46:00.000Z',
        imageUrl: undefined,
        tags: ['ai'],
        score: 18,
        duplicateCount: 1,
        interestId: 'technology',
        readTimeMinutes: 4,
        saved: false,
      },
    ];

    expect(deduplicateNewsItems(items)).toEqual([
      expect.objectContaining({
        id: 'item-1',
        duplicateCount: 2,
      }),
    ]);
  });
});

describe('rankNewsItems', () => {
  it('sorts higher scoring items ahead of lower scoring ones', () => {
    const items: NewsItem[] = [
      {
        id: 'later-low',
        title: 'Later but lower',
        summary: 'Later publication time, lower score.',
        url: 'https://example.com/later-low',
        sourceName: 'Source A',
        sourceType: 'rss',
        publishedAt: '2026-04-16T08:00:00.000Z',
        fetchedAt: '2026-04-16T08:05:00.000Z',
        imageUrl: undefined,
        tags: [],
        score: 10,
        duplicateCount: 1,
        interestId: 'technology',
        readTimeMinutes: 4,
        saved: false,
      },
      {
        id: 'earlier-high',
        title: 'Earlier but higher',
        summary: 'Higher score should win.',
        url: 'https://example.com/earlier-high',
        sourceName: 'Source B',
        sourceType: 'api',
        publishedAt: '2026-04-16T07:00:00.000Z',
        fetchedAt: '2026-04-16T07:05:00.000Z',
        imageUrl: undefined,
        tags: [],
        score: 30,
        duplicateCount: 1,
        interestId: 'technology',
        readTimeMinutes: 4,
        saved: false,
      },
    ];

    expect(rankNewsItems(items).map((item) => item.id)).toEqual([
      'earlier-high',
      'later-low',
    ]);
  });
});

describe('buildDashboardDigest', () => {
  it('returns a placeholder digest that the dashboard can render', () => {
    const digest = buildDashboardDigest();

    expect(digest.freshnessLabel).toBe('Static preview');
    expect(digest.items.length).toBeGreaterThan(0);
    expect(digest.sourceCount).toBeGreaterThan(0);
  });
});
