import type { SavedArticle } from '../../types/saved';

export interface SavedArticlePaths {
  jsonPath: string;
  markdownPath: string;
}

export function getSavedArticlePaths(article: SavedArticle): SavedArticlePaths {
  return {
    jsonPath: `saved/raw/${article.id}.json`,
    markdownPath: `saved/derived/${article.id}.md`,
  };
}
