export type SourceType = 'rss' | 'api';

export interface RawNewsRecord {
  id: string;
  sourceId: string;
  sourceName: string;
  sourceType: SourceType;
  title: string;
  summary: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  fetchedAt: string;
  sourcePriority: number;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  url: string;
  sourceName: string;
  sourceType: SourceType;
  publishedAt: string;
  fetchedAt: string;
  imageUrl?: string;
  tags: string[];
  score: number;
  duplicateCount: number;
  interestId: string;
  readTimeMinutes: number;
  saved: boolean;
}

export interface DashboardDigest {
  generatedAt: string;
  freshnessLabel: string;
  sourceCount: number;
  storyCount: number;
  items: NewsItem[];
}
