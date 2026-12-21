import { Page } from '@playwright/test';

export class DashboardPage {
  // Authenticated selectors are intentionally absent until the real page can be inspected.
  constructor(readonly page: Page) {}
}
