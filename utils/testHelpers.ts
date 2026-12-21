import { expect, Page } from '@playwright/test';

export async function expectPublicLoginPage(page: Page): Promise<void> {
  await expect(page).toHaveURL(/cuims\.tech/);
  await expect(page.getByPlaceholder('Enter User Id')).toBeVisible();
}
