import { expect, test } from '@playwright/test';

test('the home page loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/');
    await expect(page).toHaveTitle('Raed Atoui');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(errors).toEqual([]);
});

test('a project has its own address, and an unknown one is a 404', async ({ page }) => {
    expect((await page.goto('/projects/16beaver'))?.status()).toBe(200);
    expect((await page.goto('/projects/no-such-project'))?.status()).toBe(404);
});
