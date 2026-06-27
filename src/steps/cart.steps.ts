import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import { CartPage } from "../pages/CartPage";
import { CustomWorld } from "../hooks/hooks";
import { InventoryPage } from "../pages/InventoryPage";

Given("I am on the inventory page", async function (this: CustomWorld) {
  await new InventoryPage(this.page!).expectLoaded();
});

When("I add {string} to the cart", async function (this: CustomWorld, productName: string) {
  await new InventoryPage(this.page!).addItemToCart(productName);
});

When("I add the following products to the cart:", async function (
  this: CustomWorld,
  table: DataTable
) {
  await new InventoryPage(this.page!).addItemsToCart(productNamesFrom(table));
});

When("I open the cart", async function (this: CustomWorld) {
  await new InventoryPage(this.page!).openCart();
});

When("I remove {string} from the cart", async function (this: CustomWorld, productName: string) {
  await new CartPage(this.page!).removeItem(productName);
});

Then("the cart should contain {string}", async function (this: CustomWorld, productName: string) {
  await new CartPage(this.page!).expectItem(productName);
});

Then("the cart should contain the following products:", async function (
  this: CustomWorld,
  table: DataTable
) {
  await new CartPage(this.page!).expectItems(productNamesFrom(table));
});

Then("the cart should be empty", async function (this: CustomWorld) {
  await new CartPage(this.page!).expectEmpty();
});

Then("the cart badge should show {int} item(s)", async function (
  this: CustomWorld,
  count: number
) {
  await new CartPage(this.page!).expectCartBadge(count);
});

Then("the cart badge should be hidden", async function (this: CustomWorld) {
  await new CartPage(this.page!).expectCartBadgeHidden();
});

function productNamesFrom(table: DataTable) {
  return table.hashes().map((row) => row.product);
}
