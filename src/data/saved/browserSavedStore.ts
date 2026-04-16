import type { SavedArticle } from '../../types/saved';

const SAVED_ARTICLES_KEY = 'desktop-daily-signal.saved-articles';

export function loadSavedArticles(): SavedArticle[] {
  if (typeof window === 'undefined') {
    return [];
  }

  const rawValue = window.localStorage.getItem(SAVED_ARTICLES_KEY);
  if (!rawValue) {
    return [];
  }

  try {
    return JSON.parse(rawValue) as SavedArticle[];
  } catch {
    return [];
  }
}

export function saveSavedArticles(articles: SavedArticle[]) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(SAVED_ARTICLES_KEY, JSON.stringify(articles));
}
