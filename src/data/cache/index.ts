import type { DashboardDigest } from '../../types/news';

let cachedDigest: DashboardDigest | null = null;

export function readCachedDigest() {
  return cachedDigest;
}

export function writeCachedDigest(digest: DashboardDigest) {
  cachedDigest = digest;
}
