import {
  createContext,
  type PropsWithChildren,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { defaultInterests } from '../data/interests/defaultInterests';
import { browserNotificationAdapter } from '../data/notifications/browserNotificationAdapter';
import { persistSavedArticleSnapshot } from '../data/storage/browserPersistence';
import { buildSavedArticle } from '../data/saved/buildSavedArticle';
import {
  loadSavedArticles,
  saveSavedArticles,
} from '../data/saved/browserSavedStore';
import {
  loadSettings,
  saveSettings,
} from '../data/settings/browserSettingsStore';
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

export function AppStateProvider({ children }: PropsWithChildren) {
  const [savedArticles, setSavedArticles] = useState<SavedArticle[]>(() =>
    loadSavedArticles(),
  );
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    void browserNotificationAdapter.scheduleDailyDigest(
      settings.notificationTime,
    );
  }, [settings.notificationTime]);

  useEffect(() => {
    saveSavedArticles(savedArticles);
  }, [savedArticles]);

  const value = useMemo<AppStateValue>(
    () => ({
      interests: defaultInterests,
      savedArticles,
      savedStoryIds: savedArticles.map((article) => article.newsItemId),
      savedTodayCount: savedArticles.length,
      saveFeedback,
      saveStory: (item) => {
        setSavedArticles((currentArticles) => {
          if (
            currentArticles.some((article) => article.newsItemId === item.id)
          ) {
            return currentArticles;
          }

          const nextArticle = buildSavedArticle(item);
          persistSavedArticleSnapshot(nextArticle);
          return [...currentArticles, nextArticle];
        });
        setSaveFeedback(`Saved to knowledge library: ${item.title}`);
      },
      settings,
      updateSettings: (nextSettings) => {
        setSettings((currentSettings) => ({
          ...currentSettings,
          ...nextSettings,
        }));
      },
    }),
    [saveFeedback, savedArticles, settings],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}
