import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { env } from '../../config/env';

/** `loggedInPage`: a page already authenticated as the admin user. */
export const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.fillCredentials(env.adminUsername, env.adminPassword);
    await loginPage.submit();
    await loginPage.expectLoggedIn();
    await use(page);
  },
});

export { expect };
