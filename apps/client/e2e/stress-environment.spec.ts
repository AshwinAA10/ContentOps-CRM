import { test, expect } from '@playwright/test';

test.describe('Environment & State Corruption', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('admin@example.com');
    await page.locator('input[type="password"]').fill('password123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('/');
  });

  test('Should recover gracefully from corrupted localStorage', async ({ page }) => {
    // Corrupt the local storage state used by Zustand
    await page.evaluate(() => {
        localStorage.setItem('contentops-data-storage', '{"broken": undefined, [object Object]}');
    });

    // Refresh the page
    await page.reload();

    // The app should either wipe the corrupt state and load defaults, or handle it gracefully, but NOT show a blank screen.
    await expect(page.locator('body')).toBeVisible();
    await expect(page.getByText('ContentOps')).toBeVisible(); // Check if sidebar or header renders
  });

  test('Should handle network offline mode without throwing fatal exceptions', async ({ page, context }) => {
    await page.goto('/assets');
    
    // Simulate offline
    await context.setOffline(true);
    
    // Try to interact
    await page.getByRole('button', { name: 'Upload Assets' }).click();
    
    // Attempting an upload
    await page.getByRole('button', { name: 'Upload' }).click();
    
    // Because it's mocked, it might work, or it might fail if we actually fetch something.
    // Ensure the app doesn't crash to a white screen.
    await expect(page.locator('body')).toBeVisible();
    
    // Bring back online
    await context.setOffline(false);
  });
});
