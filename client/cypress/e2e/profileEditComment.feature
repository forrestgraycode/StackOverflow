Feature: Editing a user comment
As a user, I want to edit my comment after posting it in case I made a mistake or want to add additional information.

Scenario: Successful edit
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    And clicks edit on a comment
    When they fill out and submit the comment form
    Then the comment is updated and displayed with the new content

Scenario: Empty update value:
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    And clicks edit on a comment
    And submits the form with an empty text input
    Then an error message should be displayed

Scenario: Cancel edit returns to profile
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    And clicks edit on a comment
    Then clicks the cancel button
    Then they should be returned to their profile
