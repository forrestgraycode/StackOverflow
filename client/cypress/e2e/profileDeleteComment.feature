Feature: Deleting Comments
As a user, I want to delete my own comment if I no longer want it visible on the post.

Scenario: Successful Comment Deletion
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    And clicks delete on a comment
    Then the comment should be removed from their profile and the system