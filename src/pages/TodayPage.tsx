import { UtilityRail } from '../components/layout/UtilityRail';
import { DigestStoryCard } from '../components/today/DigestStoryCard';
import { LeadStoryCard } from '../components/today/LeadStoryCard';
import { SaveFeedback } from '../components/today/SaveFeedback';
import { buildTodayDigest } from '../data';
import { formatDashboardDate } from '../lib/date';
import { useAppState } from '../state/useAppState';

export function TodayPage() {
  const digest = buildTodayDigest();
  const { saveFeedback, saveStory, savedStoryIds } = useAppState();
  const digestItems = digest.items.map((item) => ({
    ...item,
    saved: savedStoryIds.includes(item.id),
  }));
  const [leadStory, ...rankedStories] = digestItems;

  return (
    <section className="today-layout">
      <div className="today-main">
        <div className="page-card">
          <p className="page-eyebrow">Today</p>
          <h1 className="page-title">Morning Signal</h1>
          <p className="page-copy">
            A ranked morning digest built for local reading, quick triage, and
            lightweight save-to-knowledge flow.
          </p>
          <div className="today-meta">
            <p className="dashboard-pill">
              {formatDashboardDate(new Date(digest.generatedAt))}
            </p>
            <p className="dashboard-pill">{digest.freshnessLabel}</p>
            <p className="dashboard-pill">{digest.storyCount} stories in preview</p>
          </div>
        </div>

        {saveFeedback ? <SaveFeedback message={saveFeedback} /> : null}

        {leadStory ? <LeadStoryCard item={leadStory} onSave={saveStory} /> : null}

        <div className="today-stream">
          {rankedStories.map((item) => (
            <DigestStoryCard key={item.id} item={item} onSave={saveStory} />
          ))}
        </div>
      </div>
      <UtilityRail items={digestItems.slice(0, 3)} />
    </section>
  );
}
