Feature: User Profile Questions
As a user, I want to be able to visit my user profile and see a list of questions I have created.

Scenario: Profile displays text that no questions have been created by the user
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    Then text should be displayed that no questions exist for the user

Scenario: Profile displays a list of the user's questions
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    And the user creates a new question
    When the user visits their profile
    Then a list of their questions should be displayed