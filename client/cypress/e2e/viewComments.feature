Feature: Get and view comments for a post
As a user, I want to see a list of a post's comments under each post, 
so I can participate in discussion about topics that arent direct answers to a question.

Scenario: Comments render under a post in a comments tab
Given the user has read and write access to the application "http://localhost:3000"
When the user clicks on a question
And the user clicks on the "Comments" tab
Then a list of the questions comments should be rendered

Scenario: Newly added comment renders under a post when added
Given the user has read and write access to the application "http://localhost:3000"
And the user logs in
When the user clicks on a question
And the user clicks on the "Comments" tab
And the user clicks on the "Add Comment" button
When the user fills out and submits the comment form
Then the new comment should be displayed under the question