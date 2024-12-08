Feature: Adding new answers
As a user
I want to add answers to questions
So that I can help other users learn and resolve problems in their code

    Scenario: Adding an answer successfully
    Given The user has write access to the application "http://localhost:3000"
    And the user logs in
    When the user clicks on a question
    And the user clicks on the "Add Answer" button
    And the user provides an answer to the question
    Then the answer should be visible under the question

    Scenario: Attempt to add an answer without required inputs
    Given the user has write access to the application "http://localhost:3000"
    And the user logs in
    When the user clicks on a question
    And the user clicks on the "Add Answer" button
    And the user provides an incomplete answer
    Then error messages should be visible prompting the user to provided required inputs
