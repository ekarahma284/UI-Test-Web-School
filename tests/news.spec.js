import { test, expect } from '@playwright/test';

test.describe('Berita & Pengumuman Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/berita');
  });

  test('TC-NEWS-01 News list display', async ({ page }) => {
    await expect(page.locator('.news-card')).toHaveCountGreaterThan(0);
  });

  test('TC-NEWS-02 News detail open', async ({ page }) => {
    await page.locator('.news-card').first().click();
    await expect(page).toHaveURL(/berita\/.+/);
  });

});
