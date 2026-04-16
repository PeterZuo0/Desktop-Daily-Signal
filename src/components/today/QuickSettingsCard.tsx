interface QuickSettingsCardProps {
  digestSize: number;
  notificationTime: string;
}

export function QuickSettingsCard({
  digestSize,
  notificationTime,
}: QuickSettingsCardProps) {
  return (
    <section className="utility-rail__card utility-rail__card--compact">
      <p className="utility-rail__eyebrow">Settings</p>
      <h2 className="utility-rail__title utility-rail__title--compact">
        Quick settings
      </h2>
      <p className="utility-rail__story-meta">Digest size: {digestSize}</p>
      <p className="utility-rail__story-meta">Notify at {notificationTime}</p>
    </section>
  );
}
