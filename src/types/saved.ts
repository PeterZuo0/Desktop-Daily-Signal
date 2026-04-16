export interface SavedArticle {
  id: string;
  newsItemId: string;
  title: string;
  sourceName: string;
  url: string;
  publishedAt: string;
  savedAt: string;
  interestId: string;
  summary: string;
  extractedText: string;
  entities: string[];
}
