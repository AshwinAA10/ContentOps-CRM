import { test, expect } from '@playwright/test';

test.describe('Concurrency & Rapid Clicks', () => {
  test.beforeEach(async ({ page }) => {
    // Login to access inner pages
    await page.goto('/login');
    await page.locator('input[type="email"]').fill('admin@example.com');
    await page.locator('input[type="password"]').fill('password123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('/');
  });

  test('Should handle rapid clicks on "Create Campaign" without crashing or making infinite elements', async ({ page }) => {
    // Find a button and click it extremely fast 50 times
    const btn = page.getByRole('button', { name: 'Create Campaign' });
    await expect(btn).toBeVisible();

    const promises: Promise<void>[] = [];
    for (let i = 0; i < 50; i++) {
        promises.push(btn.click({ force: true }).catch(() => {}));
    }
    await Promise.allSettled(promises);
    
    // The modal should be open, but we shouldn't have crashed the DOM.
    await expect(page.locator('form').filter({ hasText: 'Campaign Name' })).toBeVisible();
    
    // Fill the form and rapid-submit it to test double-submissions
    await page.getByLabel('Campaign Name').fill('Concurrency Test Campaign');
    await page.getByLabel('Budget ($)').fill('5000');
    
    const submitBtn = page.getByRole('button', { name: 'Create', exact: true });
    
    const submitPromises: Promise<void>[] = [];
    for (let i = 0; i < 20; i++) {
        submitPromises.push(submitBtn.click({ force: true }).catch(() => {}));
    }
    await Promise.allSettled(submitPromises);
    
    // We expect the modal to close and the campaign to be created.
    // If double submission happened, we might see duplicates. But at least it shouldn't crash.
    await expect(page.getByText('Concurrency Test Campaign')).toBeVisible();
  });
});
