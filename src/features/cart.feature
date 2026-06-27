Feature: Cart

  Background:
    Given I am on the login page
    When I login with username "standard_user" and password "secret_sauce"
    Given I am on the inventory page

  Scenario: Add a product to the cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show 1 item
    When I open the cart
    Then the cart should contain "Sauce Labs Backpack"

  Scenario: Add multiple products to the cart
    When I add the following products to the cart:
      | product                  |
      | Sauce Labs Backpack      |
      | Sauce Labs Bolt T-Shirt  |
    Then the cart badge should show 2 items
    When I open the cart
    Then the cart should contain the following products:
      | product                  |
      | Sauce Labs Backpack      |
      | Sauce Labs Bolt T-Shirt  |

  Scenario: Remove a product from the cart
    When I add "Sauce Labs Bike Light" to the cart
    And I open the cart
    And I remove "Sauce Labs Bike Light" from the cart
    Then the cart should be empty
    And the cart badge should be hidden
