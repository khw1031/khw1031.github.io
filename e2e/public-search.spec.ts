import { expect, test } from '@playwright/test';

test('production document lookup supports published documents and an empty collection', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('footer a[href="/inbox/"]')).toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog', { name: '문서 검색' })).toBeVisible();

  const rows = await page.locator('#nid-data').evaluate(
    (node) =>
      JSON.parse(node.textContent ?? '[]') as {
        collection: string;
        href: string;
        title: string;
      }[],
  );
  expect(rows.every((row) => ['posts', 'inbox'].includes(row.collection))).toBe(true);
  expect(rows.some((row) => /2026-h1-(kpi|self-review)/.test(row.href))).toBe(false);

  if (rows.length === 0) {
    await expect(page.locator('#nid-count')).toHaveText('0건');
    await expect(page.locator('#nid-list > li')).toHaveCount(0);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('dialog', { name: '문서 검색' })).toBeVisible();
    return;
  }

  const first = rows[0];
  await page.locator('#nid-input').fill(first.href);
  await expect(page.locator('#nid-list > li')).toHaveCount(1);
  await expect(page.locator('#nid-list')).toContainText(first.title);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new URL(first.href, page.url()).href);
  await expect(page.locator('article')).toHaveAttribute('data-pagefind-body');
});

test('public search handles an empty collection without indexing migrated documents', async ({
  page,
  request,
}) => {
  await page.goto('/search/');
  const urls = await page.evaluate(async () => {
    const modulePath = '/pagefind/pagefind.js';
    const pagefind = await import(modulePath);
    const results = await pagefind.search('Browser Page Load');
    return await Promise.all(
      results.results.map(
        async (result: { data: () => Promise<{ url: string }> }) => (await result.data()).url,
      ),
    );
  });
  expect(urls).not.toContain('/inbox/2026-07-01-browser-page-load/');
  expect(urls.every((url) => url.startsWith('/inbox/') || url.startsWith('/posts/'))).toBe(true);

  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).not.toContain('/inbox/2026-07-01-browser-page-load/');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).not.toContain('Disallow: /inbox/');
  expect(sitemap).not.toContain('/sources/');
});

test('deleted spaces and local-only inbox documents are not served', async ({ request }) => {
  for (const route of [
    '/sources/',
    '/notes/',
    '/logs/',
    '/study-note/',
    '/memo/',
    '/idea/',
    '/idea/inbox/',
    '/read-and-write/',
    '/notes/learning-skill-spec/raw.md',
    '/idea/mcp-for-apis-agents/raw.md',
    '/inbox/2026-h1-kpi/',
    '/inbox/2026-h1-kpi/raw.md',
    '/inbox/2026-h1-self-review/',
    '/inbox/2026-h1-self-review/raw.md',
    '/inbox/2026-07-01-browser-page-load/',
    '/inbox/2026-07-01-browser-page-load/raw.md',
    '/sources/top-down-learning/',
    '/sources/top-down-learning/raw.md',
  ]) {
    expect((await request.get(route)).status(), route).toBe(404);
  }
});

test('collection pages list current documents and keep Inbox outside the timeline', async ({
  page,
  request,
}) => {
  for (const route of ['/inbox/', '/posts/', '/archive/', '/tags/']) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('main a[href^="/inbox/"]')).toHaveCount(route === '/inbox/' ? 4 : 0);
    if (route === '/inbox/') {
      await expect(page.locator('main a[href="/inbox/blender/"]')).toBeVisible();
      await expect(
        page.locator('main a[href="/inbox/intelligence-and-compression/"]'),
      ).toBeVisible();
      await expect(page.locator('main a[href="/inbox/intent-is-the-new-code/"]')).toBeVisible();
      await expect(page.locator('main a[href="/inbox/web-routing/"]')).toBeVisible();
    }
    await expect(page.locator('main a[href^="/sources/"]')).toHaveCount(0);
  }
  const rss = await request.get('/rss.xml');
  expect(rss.status()).toBe(200);
  const rssText = await rss.text();
  expect(rssText).not.toContain('<item>');
  expect(rssText).not.toContain('/inbox/');
});

test('Labs remains standalone and absent from archive, tags, and RSS', async ({
  page,
  request,
}) => {
  await page.goto('/labs/');
  await expect(page.locator('main a[href="/labs/pixelate/"]')).toBeVisible();
  for (const route of ['/archive/', '/tags/']) {
    await page.goto(route);
    await expect(page.locator('main a[href^="/labs/"]')).toHaveCount(0);
  }
  expect(await (await request.get('/rss.xml')).text()).not.toContain('/labs/');
});
