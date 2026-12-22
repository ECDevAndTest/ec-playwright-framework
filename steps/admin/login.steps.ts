import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { AdminLoginPage } from '../../src/ui/admin/pages';

const { Given, Then } = createBdd();

function adminCredentials() {
  const email = process.env.MEDUSA_ADMIN_EMAIL;
  const password = process.env.MEDUSA_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'Set MEDUSA_ADMIN_EMAIL and MEDUSA_ADMIN_PASSWORD before running the admin scenario.',
    );
  }

  return { email, password };
}

Given('the admin logs in with valid credentials', async ({ page }) => {
  const { email, password } = adminCredentials();
  const login = new AdminLoginPage(page);

  await login.open();
  await login.submitCredentials(email, password);
});

Given('the admin logs in with an unknown email', async ({ page }) => {
  const login = new AdminLoginPage(page);

  await login.open();
  await login.submitCredentials(
    'unknown.admin@example.com',
    'not-the-admin-password',
  );
});

Given('the admin logs in with an invalid password', async ({ page }) => {
  const { email } = adminCredentials();
  const login = new AdminLoginPage(page);

  await login.open();
  await login.submitCredentials(email, 'not-the-admin-password');
});

Then('the admin is logged in', async ({ page }) => {
  await expect(page).toHaveURL(/\/app\/orders/);
  await expect(page.getByRole('button', { name: 'Default Store' })).toBeVisible();
});

Then('the admin is not logged in', async ({ page }) => {
  const login = new AdminLoginPage(page);

  await expect(login.invalidCredentials).toBeVisible();
  await expect(login.submit).toBeVisible();
  await expect(page).not.toHaveURL(/\/app\/orders/);
});
