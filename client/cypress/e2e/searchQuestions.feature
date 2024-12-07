#Search questions by search string or tagname/s.
Feature: Search questions by search string or tagname/s.
    As a user who has read access to Fake Stack Overflow
    I want to able to search questions by a keyword or tagname enclosed in brackets
    So I can filter my questions

#Search string in question text
Scenario: Search questions by search string
    Given The user visits the application "http://localhost:3000"
    When The user enters "40 million{enter}" in the search bar and presses Enter
    Then The user should see questions containing the term "40 million"

#Search a question by tag (t2) 
Scenario: Search questions by tagname
    Given The user visits the application "http://localhost:3000"
    When The user enters "[javascript]{enter}" in the search bar and presses Enter
    Then The user should see all questions tagged with "[javascript]"

#Search for a question using a search string that has no searched questions returned
Scenario: Search questions by search string that has no searched questions returned
    Given The user visits the application "http://localhost:3000"
    When The user enters "caroline{enter}" in the search bar and presses Enter
    Then The user should see no questions with that search string

#Search for a question using a tagname string that has no searched questions returned
Scenario: Search questions by tagname that has no searched questions returned
    Given The user visits the application "http://localhost:3000"
    When The user enters "[caroline]{enter}" in the search bar and presses Enter
    Then The user should see no questions with that tagname
