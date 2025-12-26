Feature: Login

  Scenario: As a user, I can log into the secure area
    Given I am on the login page
    When I login with username "tomsmith" and password "SuperSecretPassword!"
    Then I should see a flash message saying "You logged into a secure area!"
