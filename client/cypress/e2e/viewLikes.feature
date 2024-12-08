Feature: See votes on Posts
As a user I want to be able to see votes on a post, so I can easily see which posts people enjoy or dislike.

Scenario: Votes render on a question page
Given the user has read and write access to the application "http://localhost:3000"
And the user clicks on a question
Then a votes count should be rendered

Scenario: Votes count updates after adding a vote
Given the user has read and write access to the application "http://localhost:3000"
And the user logs in
When the user clicks on a question
And the user upvotes the post
Then the count should be updated