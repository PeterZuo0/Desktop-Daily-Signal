import { DigestSettingsCard } from '../components/settings/DigestSettingsCard';
import { InterestTreeEditor } from '../components/settings/InterestTreeEditor';
import { NotificationSettingsCard } from '../components/settings/NotificationSettingsCard';
import { useAppState } from '../state/useAppState';

export function SettingsPage() {
  const { interests, settings, updateSettings } = useAppState();

  return (
    <section className="page-shell">
      <div className="page-card">
        <p className="page-eyebrow">Preferences</p>
        <h1 className="page-title">Settings</h1>
        <p className="page-copy">
          Adjust the interest profile, digest count, and daily notification time for
          the morning briefing.
        </p>
      </div>
      <div className="settings-grid">
        <InterestTreeEditor interests={interests} />
        <DigestSettingsCard
          digestSize={settings.digestSize}
          onDigestSizeChange={(digestSize) => updateSettings({ digestSize })}
        />
        <NotificationSettingsCard
          notificationTime={settings.notificationTime}
          onNotificationTimeChange={(notificationTime) =>
            updateSettings({ notificationTime })
          }
        />
      </div>
    </section>
  );
}
