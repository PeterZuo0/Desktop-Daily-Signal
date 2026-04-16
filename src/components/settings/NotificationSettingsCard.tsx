interface NotificationSettingsCardProps {
  notificationTime: string;
  onNotificationTimeChange: (value: string) => void;
}

export function NotificationSettingsCard({
  notificationTime,
  onNotificationTimeChange,
}: NotificationSettingsCardProps) {
  return (
    <section className="settings-card">
      <div className="settings-card__header">
        <p className="page-eyebrow">Notifications</p>
        <h2 className="settings-card__title">Daily notification</h2>
      </div>
      <label className="settings-field">
        <span>Daily notification time</span>
        <input
          className="settings-input"
          name="notificationTime"
          onChange={(event) => onNotificationTimeChange(event.target.value)}
          type="time"
          value={notificationTime}
        />
      </label>
    </section>
  );
}
