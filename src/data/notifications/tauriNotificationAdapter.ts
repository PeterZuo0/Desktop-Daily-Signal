import type { NotificationAdapter } from './contracts';

export const tauriNotificationAdapter: NotificationAdapter = {
  async requestPermission() {
    return 'unsupported';
  },
  async scheduleDailyDigest() {
    return Promise.resolve();
  },
};
