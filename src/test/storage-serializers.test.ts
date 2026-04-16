import { describe, expect, it } from 'vitest';

import { toSavedArticleJson } from '../data/storage/jsonSerializer';
import { toSavedArticleMarkdown } from '../data/storage/markdownSerializer';
import type { SavedArticle } from '../types/saved';

function createSavedArticleFixture(): SavedArticle {
  return {
    id: 'saved-verge-ai-chip',
    newsItemId: 'verge-ai-chip',
    title: 'AI chipmakers race toward the next desktop inference wave',
    sourceName: 'The Verge',
    url: 'https://example.com/ai-chipmakers',
    publishedAt: '2026-04-16T08:10:00.000Z',
    savedAt: '2026-04-16T08:20:00.000Z',
    interestId: 'technology',
    summary:
      'Chip designers are leaning harder into desktop-class inference hardware as AI experiences move from cloud demos into daily local workflows.',
    extractedText:
      'Desktop inference hardware is becoming a practical layer for personal knowledge and workflow apps.',
    entities: ['NVIDIA', 'AMD', 'Desktop AI'],
  };
}

describe('saved article serializers', () => {
  it('serializes a saved article into JSON metadata and markdown content', () => {
    const article = createSavedArticleFixture();

    expect(toSavedArticleJson(article)).toContain(
      '"title":"AI chipmakers race toward the next desktop inference wave"',
    );
    expect(toSavedArticleMarkdown(article)).toContain(
      '# AI chipmakers race toward the next desktop inference wave',
    );
  });
});
