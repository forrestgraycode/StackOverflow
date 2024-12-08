Feature: Deleting questions on user profile
As a user, I want to view my questions in my profile and have the option to delete each question if desired.

Scenario: Successful delete of a question
Given the user has read and write access to the application "http://localhost:3000"
And the user logs in
And the user creates a new question
When the user visits their profile
And clicks delete on the question
Then the question should be removed from the profile and system