#View all unanswered questions.
Feature: View all unanswered questions
    As a user that has reading permissions
    I want to view all unanswered questions
    So that I can answer them

Scenario: View unanswered questions
    Given The user visits the application "http://localhost:3000"
    When The user selects the "Unanswered" filter
    Then The user should see only questions without any answers
