#View all questions based on Newest and Active order.
Feature: View all questions based on Newest and Active order
    As a user with read access to Fake Stack Overflow
    I want to browse and search the questions
    So that I can read and answer questions given the permission to write

Scenario Outline: View all questions in order
    Given the user visits the application "http://localhost:3000"
    When the user selects the "<currentOrder>" filter
    Then the user should see all the questions sorted in "<currentOrder>" order

    Examples:
      | currentOrder |
      | Newest       |
      | Active   |