export type NotificationPermissionState =
  | 'granted'
  | 'denied'
  | 'unsupported';

export interface DailyNotificationSchedule {
  time: string;
  label: string;
}
