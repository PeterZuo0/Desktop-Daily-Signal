import { PageIntro } from '../components/layout/PageIntro';
import { DigestSettingsCard } from '../components/settings/DigestSettingsCard';
import { InterestTreeEditor } from '../components/settings/InterestTreeEditor';
import { NotificationSettingsCard } from '../components/settings/NotificationSettingsCard';
import { useAppState } from '../state/useAppState';

export function SettingsPage() {
  const { interests, settings, updateSettings } = useAppState();

  return (
    <section className="page-shell">
      <PageIntro
        copy="Adjust the interest profile, digest count, and daily notification time for the morning briefing."
        eyebrow="Preferences"
        title="Settings"
      />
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
