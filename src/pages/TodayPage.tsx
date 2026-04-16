import { UtilityRail } from '../components/layout/UtilityRail';
import { DigestStoryCard } from '../components/today/DigestStoryCard';
import { LeadStoryCard } from '../components/today/LeadStoryCard';
import { MorningDigestHeader } from '../components/today/MorningDigestHeader';
import { SaveFeedback } from '../components/today/SaveFeedback';
import { buildTodayDigest } from '../data';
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
        <MorningDigestHeader
          freshnessLabel={digest.freshnessLabel}
          generatedAt={digest.generatedAt}
          storyCount={digest.storyCount}
        />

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
