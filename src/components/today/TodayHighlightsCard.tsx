import type { NewsItem } from '../../types/news';

interface TodayHighlightsCardProps {
  items: NewsItem[];
}

export function TodayHighlightsCard({ items }: TodayHighlightsCardProps) {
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
    </section>
  );
}
