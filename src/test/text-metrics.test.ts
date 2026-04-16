import { describe, expect, it } from 'vitest';

import { estimateHeadlineLines } from '../lib/textMetrics';

describe('text metrics', () => {
  it('caps ranked-card headlines at two lines in the digest layout', () => {
    const lines = estimateHeadlineLines({
      text: 'Post-Quantum Cryptography: Preparing for the Breach',
      width: 320,
      fontSize: 20,
      fontFamily: 'Georgia',
      maxLines: 2,
    });

    expect(lines).toBeLessThanOrEqual(2);
  });
});
