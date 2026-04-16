import { createContext } from 'react';

import type { InterestNode } from '../types/interest';
import type { NewsItem } from '../types/news';
import type { SavedArticle } from '../types/saved';
import type { AppSettings } from '../types/settings';

export interface AppStateValue {
  interests: InterestNode[];
  savedArticles: SavedArticle[];
  savedTodayCount: number;
  savedStoryIds: string[];
  saveFeedback: string | null;
  saveStory: (item: NewsItem) => void;
  settings: AppSettings;
  updateSettings: (nextSettings: Partial<AppSettings>) => void;
}

export const AppStateContext = createContext<AppStateValue | null>(null);
