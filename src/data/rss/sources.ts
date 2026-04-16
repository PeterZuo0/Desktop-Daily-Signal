export interface RssSource {
  id: string;
  name: string;
  url: string;
  priority: number;
}

export const rssSources: RssSource[] = [
  {
    id: 'the-verge',
    name: 'The Verge',
    url: 'https://www.theverge.com/rss/index.xml',
    priority: 4,
  },
  {
    id: 'techcrunch',
    name: 'TechCrunch',
    url: 'https://techcrunch.com/feed/',
    priority: 4,
  },
  {
    id: 'arstechnica',
    name: 'Ars Technica',
    url: 'https://feeds.arstechnica.com/arstechnica/index',
    priority: 5,
  },
];
