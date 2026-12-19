import { expect, test } from '@playwright/test';

interface CollectionSpec {
  name: string;
  path: string;
  /**
   * Non-draft entries currently in the collection. Page size is 10, so this is
   * the whole list, not a page of it. It tracks content inventory — bump it when
   * a post is added or a draft is published.
   */
  expectedCount: number;
  sampleSlug?: string;
  sampleTitleIncludes?: string;
}

const COLLECTIONS: CollectionSpec[] = [
  {
    name: 'posts',
    path: '/posts/',
    expectedCount: 0,
  },
];

for (const c of COLLECTIONS) {
  test.describe(c.name, () => {
    test(`list page renders ${c.expectedCount} entries`, async ({ page }) => {
      const response = await page.goto(c.path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('main ul > li')).toHaveCount(c.expectedCount);
    });

    const { sampleSlug, sampleTitleIncludes } = c;
    if (sampleSlug && sampleTitleIncludes) {
      test('list page links to a known detail slug', async ({ page }) => {
        await page.goto(c.path);
        const link = page.locator(`main a[href="${sampleSlug}"]`);
        await expect(link).toHaveCount(1);
      });

      test('detail page renders the title in an h1', async ({ page }) => {
        const response = await page.goto(sampleSlug);
        expect(response?.status()).toBe(200);
        await expect(page.locator('article h1').first()).toContainText(sampleTitleIncludes);
      });
    }
  });
}

test('header nav links to every collection', async ({ page }) => {
  await page.goto('/');
  for (const c of COLLECTIONS) {
    await expect(page.locator(`header a[href="${c.path}"]`)).toHaveCount(1);
  }
});

test('post detail pages expose copy-markdown link + raw md endpoint', async ({ page, request }) => {
  for (const c of COLLECTIONS) {
    if (!c.sampleSlug) continue;
    await page.goto(c.sampleSlug);
    const expectedMd = `${c.sampleSlug.replace(/\/$/, '')}/raw.md`;
    await expect(page.locator(`a[data-copy-md][href="${expectedMd}"]`)).toHaveCount(1);
    const res = await request.get(expectedMd);
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('text/markdown');
  }
});
