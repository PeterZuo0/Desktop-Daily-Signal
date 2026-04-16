import { getSavedArticlePaths } from './contracts';
import { toSavedArticleJson } from './jsonSerializer';
import { toSavedArticleMarkdown } from './markdownSerializer';
import type { SavedArticle } from '../../types/saved';

const SAVED_ARTIFACTS_KEY = 'desktop-daily-signal.saved-artifacts';

interface SavedArtifactRecord {
  jsonPath: string;
  markdownPath: string;
  jsonValue: string;
  markdownValue: string;
}

export function persistSavedArticleSnapshot(article: SavedArticle) {
  if (typeof window === 'undefined') {
    return;
  }

  const rawValue = window.localStorage.getItem(SAVED_ARTIFACTS_KEY);
  const existing = rawValue
    ? (JSON.parse(rawValue) as Record<string, SavedArtifactRecord>)
    : {};
  const paths = getSavedArticlePaths(article);

  existing[article.id] = {
    jsonPath: paths.jsonPath,
    markdownPath: paths.markdownPath,
    jsonValue: toSavedArticleJson(article),
    markdownValue: toSavedArticleMarkdown(article),
  };

  window.localStorage.setItem(SAVED_ARTIFACTS_KEY, JSON.stringify(existing));
}
