import { useAppState } from '../../state/useAppState';
import type { NewsItem } from '../../types/news';
import { AskSignalCard } from '../today/AskSignalCard';
import { QuickSettingsCard } from '../today/QuickSettingsCard';
import { SavedTodayCard } from '../today/SavedTodayCard';
import { TodayHighlightsCard } from '../today/TodayHighlightsCard';

interface UtilityRailProps {
  items: NewsItem[];
}

export function UtilityRail({ items }: UtilityRailProps) {
  const { savedTodayCount, settings } = useAppState();

  return (
    <aside className="utility-rail" aria-label="Utility">
      <TodayHighlightsCard items={items} />
      <SavedTodayCard savedTodayCount={savedTodayCount} />
      <AskSignalCard />
      <QuickSettingsCard
        digestSize={settings.digestSize}
        notificationTime={settings.notificationTime}
      />
    </aside>
  );
}
