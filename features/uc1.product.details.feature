Feature: UC-1 Product Details Verification
  As a logged-in user
  I want to verify that product details on the Product Details Page
  match the data shown on the Inventory Page
  And be able to add the item to the cart from the Details Page

  Background:
    Given I am on the SauceDemo login page
    And I login with "standard_user" and "secret_sauce"
    And I am on the inventory page

  Scenario Outline: Verify <product> details match inventory and add to cart
    When I capture the price and description of "<product>" from the inventory
    And I click on the product title "<product>"
    Then the price on the detail page should match the inventory price
    And the description on the detail page should match the inventory description
    When I add the item to the cart from the detail page
    Then the cart badge should show "1"

  Examples:
    | product                  |
    | Sauce Labs Fleece Jacket |
    | Sauce Labs Bike Light    |
