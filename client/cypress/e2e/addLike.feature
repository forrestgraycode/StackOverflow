Feature: Voting on Posts
As a user I want to be able to vote up or down on a post by pressing one of two buttons. I can only vote once.

Scenario: Liking a Post
    Given the user has read and write access to the application "http://localhost:3000"
    And the user logs in
    When the user clicks on a question
    And the user upvotes and downvotes the post
    Then the count should be updated