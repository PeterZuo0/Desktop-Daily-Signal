import { formatNotificationScheduleLabel } from '../../data/notifications/scheduleLabel';
import { useAppState } from '../../state/useAppState';

export function AppTopbar() {
  const { settings } = useAppState();

  return (
    <header className="app-topbar">
      <div>
        <p className="app-topbar__eyebrow">Daily briefing</p>
        <p className="app-topbar__title">Local-first desktop digest</p>
      </div>
      <p className="app-topbar__status">
        {formatNotificationScheduleLabel(settings.notificationTime)}
      </p>
    </header>
  );
}
