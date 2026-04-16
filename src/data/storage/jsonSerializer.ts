import type { SavedArticle } from '../../types/saved';

export function toSavedArticleJson(article: SavedArticle) {
  return JSON.stringify(article);
}
