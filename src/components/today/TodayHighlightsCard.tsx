import type { NewsItem } from '../../types/news';

interface TodayHighlightsCardProps {
  items: NewsItem[];
  savedTodayCount: number;
}

export function TodayHighlightsCard({
  items,
  savedTodayCount,
}: TodayHighlightsCardProps) {
  return (
    <section className="utility-rail__card">
      <p className="utility-rail__eyebrow">Today&apos;s highlights</p>
      <div className="utility-rail__stack">
        {items.map((item) => (
          <article key={item.id} className="utility-rail__story">
            <p className="utility-rail__story-title">{item.title}</p>
            <p className="utility-rail__story-meta">{item.sourceName}</p>
          </article>
        ))}
      </div>
      <p className="utility-rail__saved-count">{savedTodayCount} saved today</p>
    </section>
  );
}
