Feature: Viewing comments on user profile
As a user, I want to see a list of my comments on my profile, so I can track and edit my presence on other peoples posts

Scenario: Viewing comments on profile
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    Then a list of their comments should be rendered

Scenario: Make a new comment, that comment should be rendered in user profile
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits and comments on a post
    Then that comment should be displayed in their profile