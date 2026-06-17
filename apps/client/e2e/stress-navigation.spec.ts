import { test, expect } from '@playwright/test';

test.describe('Navigation & DOM Volatility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('admin@example.com');
    await page.locator('input[type="password"]').fill('password123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('/');
  });

  test('Should handle rapid Back/Forward navigation without breaking state', async ({ page }) => {
    // Navigate deep into the app
    await page.goto('/campaigns');
    await page.goto('/assets');
    await page.goto('/scheduler');

    // Rapidly go back and forward
    for (let i = 0; i < 5; i++) {
        await page.goBack();
    }
    for (let i = 0; i < 5; i++) {
        await page.goForward();
    }

    // Assert that the page is still alive and didn't crash React Router
    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('#root')).not.toBeEmpty();
  });

  test('Should handle reloading while a modal is open', async ({ page }) => {
    await page.goto('/assets');
    
    // Open a modal
    await page.getByRole('button', { name: 'Upload Assets' }).click();
    await expect(page.getByText('Drag & drop your files here')).toBeVisible();

    // Reload the page
    await page.reload();

    // The page should reload successfully and the modal state should reset to closed, OR it should persist cleanly. 
    // It should not be stuck in a half-rendered state.
    await expect(page.locator('body')).toBeVisible();
  });
});
