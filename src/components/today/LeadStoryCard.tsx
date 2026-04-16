import { formatPublishTime } from '../../lib/date';
import type { NewsItem } from '../../types/news';
import { MeasuredHeadline } from '../common/MeasuredHeadline';

interface LeadStoryCardProps {
  item: NewsItem;
  onSave: (item: NewsItem) => void;
}

export function LeadStoryCard({ item, onSave }: LeadStoryCardProps) {
  return (
    <article className="story-card story-card--lead">
      <div className="story-card__content">
        <div className="story-card__meta">
          <span>{item.sourceName}</span>
          <span>{formatPublishTime(item.publishedAt)}</span>
          <span>{item.duplicateCount} source match</span>
          <span>{item.readTimeMinutes} min read</span>
        </div>

        <MeasuredHeadline
          as="h2"
          className="story-card__title"
          fontFamily="Newsreader"
          fontSize={34}
          maxLines={3}
          text={item.title}
          width={620}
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

      <div
        aria-hidden="true"
        className="story-card__thumb"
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
