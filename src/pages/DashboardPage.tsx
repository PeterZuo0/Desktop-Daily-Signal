import { DashboardHeader } from '../components/dashboard/DashboardHeader';
import { EmptyState } from '../components/dashboard/EmptyState';
import { StoryCard } from '../components/dashboard/StoryCard';
import { buildDashboardDigest } from '../data';
import { formatDashboardDate } from '../lib/date';

export function DashboardPage() {
  const digest = buildDashboardDigest();
  const [leadStory, ...moreStories] = digest.items;

  return (
    <div className="app-shell">
      <main className="dashboard">
        <DashboardHeader
          dateLabel={formatDashboardDate(new Date(digest.generatedAt))}
          freshnessLabel={digest.freshnessLabel}
          storyCount={digest.storyCount}
          sourceCount={digest.sourceCount}
        />

        {leadStory ? (
          <section className="dashboard-grid">
            <StoryCard item={leadStory} featured />

            <div className="dashboard-stack">
              {moreStories.slice(0, 2).map((item) => (
                <StoryCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ) : (
          <EmptyState />
        )}

        {moreStories.length > 2 ? (
          <section className="story-list" aria-label="More stories">
            {moreStories.slice(2).map((item) => (
              <StoryCard key={item.id} item={item} />
            ))}
          </section>
        ) : null}
      </main>
    </div>
  );
}
