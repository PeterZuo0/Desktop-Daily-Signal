import { formatDashboardDate } from '../../lib/date';

interface MorningDigestHeaderProps {
  generatedAt: string;
  freshnessLabel: string;
  storyCount: number;
}

export function MorningDigestHeader({
  generatedAt,
  freshnessLabel,
  storyCount,
}: MorningDigestHeaderProps) {
  return (
    <header className="morning-digest-header">
      <div className="morning-digest-header__copy">
        <p className="page-eyebrow">Today</p>
        <h1 className="page-title">Morning Signal</h1>
        <p className="page-copy">
          A calm morning brief organized for fast scanning, local reading, and
          lightweight saving.
        </p>
      </div>
      <dl className="morning-digest-header__meta">
        <div>
          <dt>Edition</dt>
          <dd>{formatDashboardDate(new Date(generatedAt))}</dd>
        </div>
        <div>
          <dt>Freshness</dt>
          <dd>{freshnessLabel}</dd>
        </div>
        <div>
          <dt>Stories</dt>
          <dd>{storyCount}</dd>
        </div>
      </dl>
    </header>
  );
}
