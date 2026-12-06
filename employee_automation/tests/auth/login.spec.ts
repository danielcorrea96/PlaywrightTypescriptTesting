import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { env } from '../../config/env';

test.describe('Authentication - Login', () => {
  test('successful login with valid admin credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(env.adminUsername, env.adminPassword);
    await expect(page).toHaveURL(/\/Employee\/Create/);
  });

  test('failed login with incorrect password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto('/');
    await loginPage.login(env.adminUsername, 'wrong-password');
    await expect(page.locator('body')).toContainText('Invalid login attempt.');
  });
});
