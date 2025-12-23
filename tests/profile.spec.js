import { test, expect } from '@playwright/test';

test.describe('Profil Sekolah Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/profil');
  });

  test('TC-PR-01 Profile page display', async ({ page }) => {
    await expect(page.getByText('Profil Sekolah')).toBeVisible();
  });

  test('TC-PR-02 Vision & mission readability', async ({ page }) => {
    await expect(page.locator('.vision')).not.toBeEmpty();
    await expect(page.locator('.mission')).not.toBeEmpty();
  });

});
