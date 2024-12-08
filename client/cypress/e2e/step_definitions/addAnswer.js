import { Given, When, Then, And, Before, After } from "cypress-cucumber-preprocessor/steps";

Before(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
});

After(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
});

const QUESTION_TITLE = "Quick question about storage on android"

function fillAnswerForm(name, text) {
    cy.get("#answerUsernameInput").type(name);
    cy.get("#answerTextInput").type(text);
    
    cy.intercept('POST', 'http://localhost:8000/answer/addAnswer').as('postAnswer');

    cy.contains("Post Answer").click();

    cy.wait('@postAnswer');
}

/*
Scenario: Adding an answer successfully
    Given The user has write access to the application "http://localhost:3000"
    When the user clicks on a question
    And the user clicks on the "Answer Question" button
    And the user provides an answer to the question
    Then the answer should be visible under the question
*/

Given('The user has write access to the application {string}', (url) => {
    cy.visit(url);
})

When('the user clicks on a question', () => {
    cy.contains(QUESTION_TITLE).click();
})

And('the user clicks on the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
})

And('the user provides an answer to the question', () => {
    fillAnswerForm("Test", "Testing!");
})

Then('the answer should be visible under the question', () => {
    cy.contains("Testing!").should('exist');
})

/* 
Scenario: Attempt to add an answer without required inputs
    Given the user has write access to the application "http://localhost:3000"
    When the user clicks on a question
    And the user clicks on the "Answer Question" button
    And the user provides an incomplete answer
    Then error messages should be visible prompting the user to provided required inputs
*/

Given('the user has write access to the application {string}', (url) => {
    cy.visit(url);
})

When('the user clicks on a question', () => {
    cy.contains(QUESTION_TITLE).click();
})

And('the user clicks on the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
})

And('the user provides an incomplete answer', () => {
    cy.contains("Post Answer").click();
})

Then('error messages should be visible prompting the user to provided required inputs', () => {
    cy.contains("Username cannot be empty").should('exist');
    cy.contains('Answer text cannot be empty').should('exist');
})