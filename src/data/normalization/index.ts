import type { NewsItem, RawNewsRecord } from '../../types/news';

export function normalizeRecords(records: RawNewsRecord[]): NewsItem[] {
  return records.map((record) => ({
    id: record.id,
    title: record.title,
    summary: record.summary,
    url: record.url,
    sourceName: record.sourceName,
    sourceType: record.sourceType,
    publishedAt: record.publishedAt,
    fetchedAt: record.fetchedAt,
    imageUrl: record.imageUrl,
    tags: [],
    score: record.sourcePriority * 10,
    duplicateCount: 1,
    interestId: 'technology',
    readTimeMinutes: 4,
    saved: false,
  }));
}
