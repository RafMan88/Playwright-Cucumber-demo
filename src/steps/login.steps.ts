import { Given, Then, When } from "@cucumber/cucumber";
import { LoginPage } from "../pages/LoginPage";
import { CustomWorld } from "../hooks/hooks";

Given("I am on the login page", async function (this: CustomWorld) {
  await new LoginPage(this.page!).open();
});

When("I login with username {string} and password {string}", async function (
  this: CustomWorld,
  username: string,
  password: string
) {
  await new LoginPage(this.page!).login(username, password);
});

Then("I should be logged in", async function (this: CustomWorld) {
  await new LoginPage(this.page!).expectLoggedIn();
});
