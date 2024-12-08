Feature: Viewing liked posts on user profile
As a user, I want to see a list of posts Ive liked on my profile, so I can easily find posts I've liked in the past

Scenario: Liked posts rendered on user profile
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits their profile
    Then a list of their liked posts should be rendered

Scenario: Like a new post, that post should be rendered in user profile
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user visits and likes a post
    Then that post should be displayed in their profile