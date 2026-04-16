import type { NewsItem } from '../../types/news';

export function rankNewsItems(items: NewsItem[]): NewsItem[] {
  return [...items].sort((left, right) => {
    if (right.score !== left.score) {
      return right.score - left.score;
    }

    return (
      new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime()
    );
  });
}
