import type { Locator, Page } from '@playwright/test';

export class AdminLoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly invalidCredentials: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.password = page.getByPlaceholder('Password');
    this.submit = page.getByRole('button', { name: 'Continue with Email' });
    this.invalidCredentials = page.getByText(/invalid email or password/i);
  }

  async open() {
    await this.page.goto('/app');
  }

  async submitCredentials(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
