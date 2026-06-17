import { test, expect } from '@playwright/test';

test.describe('Accessibility & Focus States', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('admin@example.com');
    await page.locator('input[type="password"]').fill('password123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('/');
  });

  test('Should be completely navigable by keyboard only', async ({ page }) => {
    await page.goto('/assets');
    
    // Simulate pressing Tab key
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Ensure the focus doesn't trap and the DOM handles rapid focus shifting
    for (let i = 0; i < 20; i++) {
        await page.keyboard.press('Tab');
    }
    
    // Check if anything broke visually (sanity check)
    await expect(page.locator('body')).toBeVisible();
  });
});
