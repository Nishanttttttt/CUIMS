import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testData } from '../test-data/testData';
import { expectPublicLoginPage } from '../utils/testHelpers';

test.describe('Safe negative login checks', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('TC-031: empty User ID submission keeps the public login form available', async ({ page }) => {
    const login = new LoginPage(page);
    await login.clickNext();
    await expectPublicLoginPage(page);
  });

  const nonSubmittingCases = [
    { id: 'TC-032', title: 'spaces-only value', value: '   ' },
    { id: 'TC-033', title: 'unsupported punctuation', value: '!@#$%^&*' },
    { id: 'TC-038', title: 'overlength candidate', value: 'QAINVALID99999' },
  ];

  for (const { id, title, value } of nonSubmittingCases) {
    test(`${id}: ${title} can be inspected without submitting authentication data`, async ({ page }) => {
      const login = new LoginPage(page);
      await login.enterUserId(value);
      await expectPublicLoginPage(page);
    });
  }

  test('TC-040: clearing a candidate value leaves the page in its unauthenticated state', async ({ page }) => {
    const login = new LoginPage(page);
    await login.enterUserId(testData.invalidUserId);
    await login.userIdInput.clear();
    await expect(login.userIdInput).toHaveValue('');
    await expectPublicLoginPage(page);
  });
});
