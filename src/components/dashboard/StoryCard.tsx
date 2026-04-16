import { formatPublishTime } from '../../lib/date';
import type { NewsItem } from '../../types/news';

interface StoryCardProps {
  item: NewsItem;
  featured?: boolean;
}

export function StoryCard(props: StoryCardProps) {
  const { item, featured = false } = props;

  return (
    <article className={`story-card${featured ? ' story-card--lead' : ''}`}>
      <div className="story-card__content">
        <div className="story-card__meta">
          <span>{item.sourceName}</span>
          <span>{formatPublishTime(item.publishedAt)}</span>
          <span>{item.duplicateCount} source match</span>
        </div>

        <h2 className="story-card__title">{item.title}</h2>
        <p className="story-card__summary">{item.summary}</p>
        <a
          className="story-card__link"
          href={item.url}
          target="_blank"
          rel="noreferrer"
        >
          Open source article
        </a>
      </div>

      <div
        className="story-card__thumb"
        aria-hidden="true"
        style={
          item.imageUrl
            ? {
                backgroundImage: `linear-gradient(135deg, rgba(25, 41, 35, 0.18), rgba(191, 155, 109, 0.16)), url(${item.imageUrl})`,
              }
            : undefined
        }
      />
    </article>
  );
}
