import {
  createContext,
  type PropsWithChildren,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { defaultInterests } from '../data/interests/defaultInterests';
import {
  loadSettings,
  saveSettings,
} from '../data/settings/browserSettingsStore';
import type { InterestNode } from '../types/interest';
import type { NewsItem } from '../types/news';
import type { AppSettings } from '../types/settings';

export interface AppStateValue {
  interests: InterestNode[];
  savedTodayCount: number;
  savedStoryIds: string[];
  saveFeedback: string | null;
  saveStory: (item: NewsItem) => void;
  settings: AppSettings;
  updateSettings: (nextSettings: Partial<AppSettings>) => void;
}

export const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [savedStoryIds, setSavedStoryIds] = useState<string[]>([]);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const value = useMemo<AppStateValue>(
    () => ({
      interests: defaultInterests,
      savedStoryIds,
      savedTodayCount: savedStoryIds.length,
      saveFeedback,
      saveStory: (item) => {
        setSavedStoryIds((currentIds) => {
          if (currentIds.includes(item.id)) {
            return currentIds;
          }

          return [...currentIds, item.id];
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
    [saveFeedback, savedStoryIds, settings],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}
