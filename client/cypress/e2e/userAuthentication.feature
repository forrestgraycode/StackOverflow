Feature: User Authentication
As a user, 
I want to be able to authenticate my presence on the platform through signing in and signing up,
so that I can protect my private personal data and securely interact with the platform.

    Scenario: Logging in as a preexisting user
    Given the user has read and write access to the application "http://localhost:3000"
    When the user clicks on the "Login" button
    And the user provides their credentials
    And the user submits the login request
    Then the user should be redirected to the "Home" page
    And the "Profile" button should be visible

    Scenario: Signing up as a new user
    Given the user has read and write access to the application "http://localhost:3000"
    And the user navigates to the signup form
    And the user does not have an existing account on the platform
    When the user inputs information to create a new account and submits
    Then a new account should be created for the user
    And a user session should be created for the user with their new credentials

    Scenario: Creating a Question (1)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has not signed in or authenticated their presence on the platform
    When the user tries to submit a new question
    Then the user should be prompted to sign in, so they can be authenticated

    Scenario: Creating a Question (2)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has signed in and authenticated their presence on the platform
    When the user tries to submit a new question into the application
    Then the question should be created

    Scenario: Creating an Answer (1)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has not signed in
    When that user tries to submit a new answer
    Then they should be prompted to login so they can be authenticated

    Scenario: Creating an Answer (2)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has signed in
    When that user tries to submit a new answer
    Then the user should be allowed to create a new answer

    Scenario: Creating a like/dislike (1)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has not signed in
    When that user tries to like or dislike a question
    Then the user should be prompted to login, so they can be authenticated

    Scenario: Creating a like/dislike (2)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has signed in
    When that user tries to like or dislike a question
    Then the user should be able to complete the operation

    Scenario: Creating a Comment (1)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has not signed in
    When the user tries to submit a new comment
    Then the user should be prompted to login, so they can be authenticated for commenting

    Scenario: Creating a Comment (2)
    Given the user has read and write access to the application "http://localhost:3000"
    And that user has signed in
    When the user tries to submit a new comment
    Then the operation should succeed