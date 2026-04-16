import { apiSources } from '../api/sources';
import { readCachedDigest, writeCachedDigest } from '../cache';
import { deduplicateNewsItems } from '../deduplication';
import { normalizeRecords } from '../normalization';
import { rankNewsItems } from '../ranking';
import { rssSources } from '../rss/sources';
import { createSeedRecords } from './mockDigest';
import type { DashboardDigest } from '../../types/news';

export function buildTodayDigest(): DashboardDigest {
  const cachedDigest = readCachedDigest();

  if (cachedDigest) {
    return cachedDigest;
  }

  const normalizedStories = normalizeRecords(createSeedRecords());
  const deduplicatedStories = deduplicateNewsItems(normalizedStories);
  const rankedStories = rankNewsItems(deduplicatedStories);

  const digest: DashboardDigest = {
    generatedAt: new Date().toISOString(),
    freshnessLabel: 'Static preview',
    sourceCount: rssSources.length + apiSources.length,
    storyCount: rankedStories.length,
    items: rankedStories,
  };

  writeCachedDigest(digest);

  return digest;
}
