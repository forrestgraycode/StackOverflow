#View all tags in the system and the the number of questions associated with each tag.
Feature: Viewing tags
  As a user
  I want to view all tags
  So that I can browse questions by tags

  Scenario: View tags and associated question counts
    Given The user visits the application "http://localhost:3000"
    When The user navigates to the "Tags" page
    Then The user should see all tags with their associated question counts
  
  Scenario: View questions for a specific tag
  Given the user visits the application "http://localhost:3000"
  When the user navigates to the "Tags" page
  And the user clicks on the "javascript" tag
  Then the questions associated with that tag should be displayed

  Scenario: Newly created tag should appear in tags page
  Given the user visits the application "http://localhost:3000"
  And the user logs in
  And the user creates a question with a new tag
  Then the tag should appear on the tags page