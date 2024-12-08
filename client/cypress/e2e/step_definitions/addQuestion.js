import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps';

const newQuestion = {
    title: "How to add a question to the database?",
    text: "I am trying to add a question to the database using JavaScript, but I am not sure how to do it. Can someone help me?",
    tags: "database javascript",
    user: "elephantCDE"
}

function fillForm(q) {
    if(q.title)
        cy.get("#formTitleInput").type(q.title);
    if(q.text)
        cy.get("#formTextInput").type(q.text);
    if(q.tags)
        cy.get("#formTagInput").type(q.tags);
}

// Scenario: Add a new question successfully
//     Given The user has write access to the application "http://localhost:3000"
//     And the user logs in
//     When The user clicks the "Ask a Question" button
//     And fills out the necessary fields
//     And clicks the "Post Question" button
//     Then The user should see the new question in the Home page

Given('The user has write access to the application {string}', (url) => {
    cy.visit(url);
});

And('the user logs in', () => {
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
})

When('The user clicks the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
});

And('fills out the necessary fields', () => {
    cy.get("#formTitleInput").type("Test Question");
    cy.get("#formTextInput").type("Test text");
    cy.get("#formTagInput").type("TestTag");
});

And('clicks the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
});

Then('The user should see the new question in the All Questions page', () => {
    cy.contains("Home");
    cy.contains("Test Question").should("exist");
});


// Scenario Outline: Add a new question with missing fields
// Given The user has write access to the application "http://localhost:3000"
// And the user logs in
// When The user clicks the "Ask a Question" button
// And fills out the necessary fields except "<missingField>"
// And clicks the "Post Question" button
// Then The user should see an error message "<errorMessage>"
// And the user should see the "Post Question" button

// Examples:
// | missingField | errorMessage |
// | title | Title cannot be empty |
// | text | Text cannot be empty |
// | tags | Should have at least 1 tag |
// | user | Username cannot be empty |


Given('The user has write access to the application {string}', (url) => {
    cy.visit(url);
});

And('the user logs in', () => {
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
})

When('The user clicks the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
});

And('fills out the necessary fields except {string}', (missingField) => {
    let q = {...newQuestion, [missingField]: ''};
    fillForm(q);
});

And('clicks the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
});

Then('The user should see an error message {string}', (errorMessage) => {
    cy.contains(errorMessage, {matchCase: false});
});

And('the user should see the {string} button', (buttonName) => {
    cy.contains(buttonName);
});