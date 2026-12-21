import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Public navigation', () => {
  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).open();
  });

  test('TC-056: registration link exposes the observed destination', async ({ page }) => {
    await expect(new LoginPage(page).registrationLink).toHaveAttribute(
      'href',
      'https://registration.cuchd.in/login.aspx',
    );
  });

  test('TC-059: Google Play destination uses the public Play Store host', async ({ page }) => {
    await expect(new LoginPage(page).googlePlayLink).toHaveAttribute('href', /^https:\/\/play\.google\.com\//);
  });

  test('TC-061: App Store destination uses the Apple App Store host', async ({ page }) => {
    await expect(new LoginPage(page).appStoreLink).toHaveAttribute('href', /^https:\/\/apps\.apple\.com\//);
  });

  test('TC-063: all observed public destinations use HTTPS', async ({ page }) => {
    const links = page.getByRole('link');
    const destinations = await links.evaluateAll((elements) =>
      elements.map((element) => (element as HTMLAnchorElement).href),
    );
    expect(destinations).toHaveLength(3);
    for (const destination of destinations) {
      expect(new URL(destination).protocol).toBe('https:');
    }
  });

  test('TC-064: public links have distinct destinations', async ({ page }) => {
    const destinations = await page.getByRole('link').evaluateAll((elements) =>
      elements.map((element) => (element as HTMLAnchorElement).href),
    );
    expect(new Set(destinations).size).toBe(3);
  });

});
