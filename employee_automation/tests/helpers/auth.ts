import { Page, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { env } from '../../config/env';

export async function login(page: Page, username = env.adminUsername, password = env.adminPassword) {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  // wait for redirect to employee create or employee list
  await expect(page).toHaveURL(/\/Employee(\/Create)?/);
}
