import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly userIdInput: Locator;
  readonly nextButton: Locator;
  readonly loginHeading: Locator;
  readonly registrationLink: Locator;
  readonly logo: Locator;
  readonly welcomeMessage: Locator;
  readonly googlePlayLink: Locator;
  readonly appStoreLink: Locator;
  readonly alert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userIdInput = page.getByPlaceholder('Enter User Id');
    this.nextButton = page.getByRole('button', { name: 'NEXT' });
    this.loginHeading = page.getByRole('heading', { name: 'Log in' });
    this.registrationLink = page.getByRole('link', { name: 'Click here for Registration' });
    this.logo = page.getByRole('img', { name: 'CUIMS Logo' });
    this.welcomeMessage = page.getByText('Welcome to University Information', { exact: false });
    this.googlePlayLink = page.getByRole('link', { name: 'Get it on Google Play' });
    this.appStoreLink = page.getByRole('link', { name: 'Download on App Store' });
    this.alert = page.getByRole('alert');
  }

  async open(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'load' });
    await this.isDisplayed();
  }

  async isDisplayed(): Promise<void> {
    await expect(this.loginHeading).toBeVisible();
    await expect(this.userIdInput).toBeVisible();
    await expect(this.nextButton).toBeVisible();
  }

  async enterUserId(userId: string): Promise<void> {
    await this.userIdInput.fill(userId);
  }

  async clickNext(): Promise<void> {
    await this.nextButton.click();
  }

  async readValidationMessage(): Promise<string> {
    const alert = this.page.getByRole('alert');
    return (await alert.isVisible()) ? (await alert.innerText()).trim() : '';
  }
}
