Feature: UC-2 Footer Social Links
  As a logged-in user
  I want to verify that the footer contains visible social media links
  That point to the correct Twitter, Facebook and LinkedIn URLs

  Background:
    Given I am on the SauceDemo login page
    And I login with "standard_user" and "secret_sauce"
    And I am on the inventory page

  Scenario: Footer social links are visible after scrolling
    When I scroll to the footer
    Then the Twitter link should be visible
    And the Facebook link should be visible
    And the LinkedIn link should be visible

  @bonus
  Scenario: Social links point to correct URLs
    When I scroll to the footer
    Then the Twitter link href should contain "twitter.com"
    And the Facebook link href should contain "facebook.com"
    And the LinkedIn link href should contain "linkedin.com"
