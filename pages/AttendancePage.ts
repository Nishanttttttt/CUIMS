import { Page } from '@playwright/test';

export class AttendancePage {
  // Authenticated selectors are intentionally absent until the real page can be inspected.
  constructor(readonly page: Page) {}
}
