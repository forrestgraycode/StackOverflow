#View the answers to all questions that have answers.
Feature: View the answers to all questions that have answers.
    As a user with read access to Fake Stack Overflow
    I want to view all answers to a question in the application
    So I can see them, learn from them, or expand upon them

Scenario: View answers for a question
    Given The user visits the application "http://localhost:3000"
    When The user clicks on a question with answers
    Then The user should see the answers to the question

Scenario: View answers after adding a new answer
    Given The user visits the application "http://localhost:3000"
    And the user logs in
    When the user submits a new answer
    Then the answer should be rendered under the question
