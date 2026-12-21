import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Public login page', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('TC-001: public login page loads at the CUIMS origin', async ({ page }) => {
    await expect(page).toHaveURL('https://cuims.tech/');
  });

  test('TC-002: browser title identifies CUIMS', async ({ page }) => {
    await expect(page).toHaveTitle('CUIMS - Chandigarh University Information Management System');
  });

  test('TC-003: login heading is displayed', async ({ page }) => {
    await expect(new LoginPage(page).loginHeading).toHaveText('Log in');
  });

  test('TC-004: CUIMS logo is displayed', async ({ page }) => {
    await expect(new LoginPage(page).logo).toBeVisible();
  });

  test('TC-006: welcome message identifies the Mohali campus', async ({ page }) => {
    await expect(new LoginPage(page).welcomeMessage).toContainText('Mohali Campus');
  });

  test('TC-007: User ID field is visible', async ({ page }) => {
    await expect(new LoginPage(page).userIdInput).toBeVisible();
  });

  test('TC-008: NEXT button is visible', async ({ page }) => {
    await expect(new LoginPage(page).nextButton).toBeVisible();
  });

  test('TC-011: registration link is displayed', async ({ page }) => {
    await expect(new LoginPage(page).registrationLink).toBeVisible();
  });

  test('TC-012: Google Play badge link is displayed', async ({ page }) => {
    await expect(new LoginPage(page).googlePlayLink).toBeVisible();
  });

  test('TC-013: App Store badge link is displayed', async ({ page }) => {
    await expect(new LoginPage(page).appStoreLink).toBeVisible();
  });
});