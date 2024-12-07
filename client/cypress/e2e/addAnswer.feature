#Post a new answer.
Feature: Adding new answers
    As a user with write access to Fake Stack Overflow
    I want to add a new question to the application
    So that I can ask a question to the community

Scenario: Add a new answer successfully
Given The user has write access to the application "http://localhost:3000"
When The user navigates to the existing question "Programmatically navigate using React router"
And The user clicks the "Answer Question" button
And The user fills out the answer form with valid details
And clicks the "Post Answer" button
Then The user should see the new answer under the question

Scenario Outline: Add a new answer with missing fields
Given The user has write access to the application "http://localhost:3000"
When The user navigates to the existing question "Programmatically navigate using React router"
And The user clicks the "Answer Question" button
And fills out the necessary fields except "<missingField>"
And clicks the "Post Answer" button
Then The user should see an error message "<errorMessage>"
And the user should see the "Post Answer" button

Examples:
| missingField | errorMessage |
| user | Username cannot be empty |
| text | Answer text cannot be empty |
