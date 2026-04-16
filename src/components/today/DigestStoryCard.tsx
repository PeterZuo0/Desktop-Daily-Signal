import { formatPublishTime } from '../../lib/date';
import type { NewsItem } from '../../types/news';
import { MeasuredHeadline } from '../common/MeasuredHeadline';

interface DigestStoryCardProps {
  item: NewsItem;
  onSave: (item: NewsItem) => void;
}

export function DigestStoryCard({ item, onSave }: DigestStoryCardProps) {
  return (
    <article className="story-card">
      <div className="story-card__content">
        <div className="story-card__meta">
          <span>{item.sourceName}</span>
          <span>{formatPublishTime(item.publishedAt)}</span>
          <span>{item.readTimeMinutes} min read</span>
        </div>

        <MeasuredHeadline
          as="h2"
          className="story-card__title"
          fontFamily="Georgia"
          fontSize={22}
          maxLines={2}
          text={item.title}
          width={420}
        />
        <p className="story-card__summary">{item.summary}</p>

        <div className="story-card__actions">
          <a
            className="story-card__link"
            href={item.url}
            rel="noreferrer"
            target="_blank"
          >
            Open source article
          </a>
          <button
            className="story-card__save"
            disabled={item.saved}
            onClick={() => onSave(item)}
            type="button"
          >
            {item.saved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>
    </article>
  );
}
