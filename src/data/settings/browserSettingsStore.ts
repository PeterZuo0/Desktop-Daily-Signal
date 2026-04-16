import type { AppSettings } from '../../types/settings';
import { defaultSettings } from './defaultSettings';

const SETTINGS_STORAGE_KEY = 'desktop-daily-signal.settings';

export function loadSettings(): AppSettings {
  if (typeof window === 'undefined') {
    return defaultSettings;
  }

  const rawValue = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
  if (!rawValue) {
    return defaultSettings;
  }

  try {
    const parsed = JSON.parse(rawValue) as Partial<AppSettings>;

    return {
      digestSize: parsed.digestSize ?? defaultSettings.digestSize,
      notificationTime:
        parsed.notificationTime ?? defaultSettings.notificationTime,
    };
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: AppSettings) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
}
