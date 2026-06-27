import { expect, Page } from "@playwright/test";
import { env } from "../utils/env";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(env.baseUrl);
  }

  async login(username: string, password: string) {
    await this.page.locator("#user-name").fill(username);
    await this.page.locator("#password").fill(password);
    await this.page.locator("#login-button").click();
  }

  async expectLoggedIn() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
  }
}
