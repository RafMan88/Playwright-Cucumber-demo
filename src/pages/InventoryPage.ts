import { expect, Page } from "@playwright/test";

export class InventoryPage {
  constructor(private readonly page: Page) {}

  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.page.locator(".inventory_item")).toHaveCount(6);
  }

  async addItemToCart(productName: string) {
    const product = this.productByName(productName);

    await expect(product.locator(".inventory_item_name")).toHaveText(productName);
    await product.getByRole("button", { name: "Add to cart" }).click();
  }

  async addItemsToCart(productNames: string[]) {
    for (const productName of productNames) {
      await this.addItemToCart(productName);
    }
  }

  async openCart() {
    await this.page.locator(".shopping_cart_link").click();
  }

  async expectCartBadge(count: number) {
    await expect(this.page.locator(".shopping_cart_badge")).toHaveText(String(count));
  }

  private productByName(productName: string) {
    return this.page.locator(".inventory_item").filter({ hasText: productName });
  }
}
