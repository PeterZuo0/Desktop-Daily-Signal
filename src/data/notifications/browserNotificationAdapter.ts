import type { NotificationAdapter } from './contracts';

export const browserNotificationAdapter: NotificationAdapter = {
  async requestPermission() {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'unsupported';
    }

    return window.Notification.permission === 'granted' ? 'granted' : 'denied';
  },
  async scheduleDailyDigest() {
    return Promise.resolve();
  },
};
