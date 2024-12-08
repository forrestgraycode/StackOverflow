Feature: Editing questions through the user profile
As a user, I want to view my questions in my profile and have the option to edit each question’s content so I can fix mistakes or add context.

Scenario: Successful edit of a question
Given the user has read and write access to the application "http://localhost:3000"
And the user logs in
And the user creates a new question
When the user visits their profile
And clicks edit on the question
And fills out the edit form
When they submit the form the question should be updated

Scenario: Invalid edit form title input
Given the user has read and write access to the application "http://localhost:3000"
And the user logs in
And the user creates a new question
When the user visits their profile
And clicks edit on the question
And submits an empty value for title
Then an error message should render

Scenario: Invalid edit form text input
Given the user has read and write access to the application "http://localhost:3000"
And the user logs in
And the user creates a new question
When the user visits their profile
And clicks edit on the question
And submits an empty value for text
Then an error message should appear
