import type { NotificationPermissionState } from '../../types/notifications';

export interface NotificationAdapter {
  requestPermission(): Promise<NotificationPermissionState>;
  scheduleDailyDigest(time: string): Promise<void>;
}
