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
import type { AppSettings } from '../types/settings';

export interface AppStateValue {
  interests: InterestNode[];
  savedTodayCount: number;
  settings: AppSettings;
  updateSettings: (nextSettings: Partial<AppSettings>) => void;
}

export const AppStateContext = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: PropsWithChildren) {
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const value = useMemo<AppStateValue>(
    () => ({
      interests: defaultInterests,
      savedTodayCount: 0,
      settings,
      updateSettings: (nextSettings) => {
        setSettings((currentSettings) => ({
          ...currentSettings,
          ...nextSettings,
        }));
      },
    }),
    [settings],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}
