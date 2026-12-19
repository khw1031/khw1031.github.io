import { describe, expect, it } from 'vitest';
import { isLocalOnlyContent } from '../src/lib/local-content';

describe('local-only inbox documents', () => {
  it('excludes internal KPI and all performance-review variants', () => {
    for (const file of [
      '2026-h1-kpi.md',
      '2026-h1-self-review.md',
      '2026-h1-self-review-draft.md',
    ]) {
      expect(isLocalOnlyContent('inbox', file)).toBe(true);
    }
  });

  it('keeps ordinary inbox captures and other collections available', () => {
    expect(isLocalOnlyContent('inbox', '2026-07-01-browser-page-load.md')).toBe(false);
    expect(isLocalOnlyContent('posts', '2026-h1-kpi.md')).toBe(false);
  });
});
