import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testData } from '../test-data/testData';

test.describe('User ID field validation (local input only)', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('TC-016: User ID field is editable', async ({ page }) => {
    await expect(new LoginPage(page).userIdInput).toBeEditable();
  });

  test('TC-018: User ID field declares the observed 10-character limit', async ({ page }) => {
    await expect(new LoginPage(page).userIdInput).toHaveAttribute('maxlength', '10');
  });

  const valueCases = [
    { id: 'TC-020', title: 'lowercase alphabetic value is normalized to uppercase', value: 'qauser', expected: 'QAUSER' },
    { id: 'TC-022', title: 'mixed alphanumeric value is normalized to uppercase', value: 'QaUser09', expected: 'QAUSER09' },
    { id: 'TC-025', title: 'a value at the observed length limit', value: testData.userIdAtObservedLimit },
  ];

  for (const { id, title, value, expected } of valueCases) {
    test(`${id}: field accepts ${title} without submitting it`, async ({ page }) => {
      const login = new LoginPage(page);
      if (expected) {
        await login.userIdInput.pressSequentially(value);
      } else {
        await login.enterUserId(value);
      }
      await expect(login.userIdInput).toHaveValue(expected ?? value);
      await expect(page).toHaveURL('https://cuims.tech/');
    });
  }

  test('TC-026: field truncates a value beyond its observed length limit', async ({ page }) => {
    const login = new LoginPage(page);
    await login.userIdInput.pressSequentially(testData.userIdOverObservedLimit);
    await expect(login.userIdInput).toHaveValue('QAUSER1234');
  });

  test('TC-027: User ID field can be cleared after entry', async ({ page }) => {
    const login = new LoginPage(page);
    await login.enterUserId('QAUSER09');
    await login.userIdInput.clear();
    await expect(login.userIdInput).toHaveValue('');
  });

  test('TC-028: User ID field can receive keyboard focus', async ({ page }) => {
    const login = new LoginPage(page);
    await login.userIdInput.focus();
    await expect(login.userIdInput).toBeFocused();
  });

  test('TC-029: keyboard typing updates the User ID field', async ({ page }) => {
    const login = new LoginPage(page);
    await login.userIdInput.focus();
    await page.keyboard.type('QAKEY123');
    await expect(login.userIdInput).toHaveValue('QAKEY123');
  });

  test('TC-030: entering a new value replaces the previous value', async ({ page }) => {
    const login = new LoginPage(page);
    await login.enterUserId('FIRST123');
    await login.enterUserId('SECOND9');
    await expect(login.userIdInput).toHaveValue('SECOND9');
  });
});

test.describe('Public login UI and element visibility', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('TC-043: the page exposes the three observed public links', async ({ page }) => {
    await expect(page.getByRole('link')).toHaveCount(3);
  });

  test('TC-044: no password field is shown before the User ID step', async ({ page }) => {
    await expect(page.getByLabel(/password/i)).toHaveCount(0);
    await expect(page.locator('input[type="password"]')).toHaveCount(0);
  });

  test('TC-045: the login heading uses level two semantics', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Log in', level: 2 })).toBeVisible();
  });

  test('TC-048: User ID field has its observed accessible placeholder', async ({ page }) => {
    await expect(new LoginPage(page).userIdInput).toHaveAttribute('placeholder', 'Enter User Id');
  });

  test('TC-054: primary login controls remain visible at a narrow viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const login = new LoginPage(page);
    await expect(login.loginHeading).toBeVisible();
    await expect(login.userIdInput).toBeVisible();
    await expect(login.nextButton).toBeVisible();
  });

});
