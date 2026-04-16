import { useAppState } from '../../state/useAppState';
import type { NewsItem } from '../../types/news';
import { AskSignalCard } from '../today/AskSignalCard';
import { TodayHighlightsCard } from '../today/TodayHighlightsCard';

interface UtilityRailProps {
  items: NewsItem[];
}

export function UtilityRail({ items }: UtilityRailProps) {
  const { savedTodayCount } = useAppState();

  return (
    <aside className="utility-rail" aria-label="Utility">
      <TodayHighlightsCard items={items} savedTodayCount={savedTodayCount} />
      <AskSignalCard />
    </aside>
  );
}
