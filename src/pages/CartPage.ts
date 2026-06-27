import { expect, Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*cart.html/);
  }

  async expectItems(productNames: string[]) {
    await this.expectLoaded();
    await expect(this.page.locator(".cart_item")).toHaveCount(productNames.length);

    for (const productName of productNames) {
      await this.expectItem(productName);
    }
  }

  async expectItem(productName: string) {
    const product = this.productByName(productName);

    await expect(product.locator(".inventory_item_name")).toHaveText(productName);
  }

  async removeItem(productName: string) {
    const product = this.productByName(productName);

    await expect(product.locator(".inventory_item_name")).toHaveText(productName);
    await product.getByRole("button", { name: "Remove" }).click();
  }

  async expectEmpty() {
    await expect(this.page.locator(".cart_item")).toHaveCount(0);
  }

  async expectCartBadgeHidden() {
    await expect(this.page.locator(".shopping_cart_badge")).toBeHidden();
  }

  async expectCartBadge(count: number) {
    await expect(this.page.locator(".shopping_cart_badge")).toHaveText(String(count));
  }

  private productByName(productName: string) {
    return this.page.locator(".cart_item").filter({ hasText: productName });
  }
}
