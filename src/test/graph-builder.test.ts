import { describe, expect, it } from 'vitest';

import { buildInterestGraph } from '../data/graph/buildInterestGraph';
import type { SavedArticle } from '../types/saved';

const savedArticleFixtures: SavedArticle[] = [
  {
    id: 'saved-ars-open-models',
    newsItemId: 'ars-open-models',
    title: 'Open models are reshaping how developers ship desktop AI tools',
    sourceName: 'Ars Technica',
    url: 'https://example.com/open-models',
    publishedAt: '2026-04-16T07:45:00.000Z',
    savedAt: '2026-04-16T08:20:00.000Z',
    interestId: 'technology',
    summary: 'Open models are changing local agent economics.',
    extractedText: 'OpenAI and Anthropic both appear in this local tooling story.',
    entities: ['OpenAI', 'Anthropic', 'Open models'],
  },
];

describe('buildInterestGraph', () => {
  it('groups saved articles and extracted entities by interest', () => {
    const graph = buildInterestGraph(savedArticleFixtures);

    expect(graph.interests).toContainEqual(
      expect.objectContaining({ id: 'technology' }),
    );
    expect(graph.nodes).toContainEqual(
      expect.objectContaining({ kind: 'company', label: 'OpenAI' }),
    );
  });
});
