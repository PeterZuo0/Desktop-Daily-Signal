interface DashboardHeaderProps {
  dateLabel: string;
  freshnessLabel: string;
  storyCount: number;
  sourceCount: number;
}

export function DashboardHeader(props: DashboardHeaderProps) {
  const { dateLabel, freshnessLabel, storyCount, sourceCount } = props;

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__top">
        <div>
          <p className="dashboard-header__eyebrow">Local Tech Digest</p>
          <h1 className="dashboard-header__title">Desktop Daily Signal</h1>
          <p className="dashboard-header__subtitle">
            A local-first dashboard shell for the daily tech briefing. Phase 1
            uses a static preview so the UI and data boundaries can stabilize
            before live ingestion begins.
          </p>
        </div>

        <div className="dashboard-header__controls">
          <button
            className="dashboard-header__button"
            type="button"
            disabled
          >
            Refresh digest
          </button>
          <p className="dashboard-pill">{dateLabel}</p>
        </div>
      </div>

      <div className="dashboard-header__meta">
        <p className="dashboard-pill">{freshnessLabel}</p>
        <p className="dashboard-pill">{storyCount} stories in preview</p>
        <p className="dashboard-pill">{sourceCount} configured sources</p>
      </div>
    </header>
  );
}
