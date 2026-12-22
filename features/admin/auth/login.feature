Feature: Hosted admin login

  Scenario: Login with valid credentials
    Given the admin logs in with valid credentials
    Then the admin is logged in

  Scenario: Login with an unknown email
    Given the admin logs in with an unknown email
    Then the admin is not logged in

  Scenario: Login with an invalid password
    Given the admin logs in with an invalid password
    Then the admin is not logged in
