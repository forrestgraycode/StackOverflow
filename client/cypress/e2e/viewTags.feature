#View all tags in the system and the the number of questions associated with each tag.
Feature: Viewing tags
  As a user
  I want to view all tags
  So that I can browse questions by tags

  Scenario: View tags and associated question counts
    Given The user visits the application "http://localhost:3000"
    When The user navigates to the "Tags" page
    Then The user should see all tags with their associated question counts
