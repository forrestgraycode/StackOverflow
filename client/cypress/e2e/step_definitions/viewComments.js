import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario: Comments render under a post in a comments tab
// Given the user has read and write access to the application "http://localhost:3000"
// When the user clicks on a question
// And the user clicks on the "Comments" tab
// Then a list of the questions comments should be rendered

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When("the user clicks on a question", () => {
  cy.contains("Quick question about storage on android").click();
});

And("the user clicks on the {string} tab", (tab) => {
  cy.contains(tab).click();
});

Then("a list of the questions comments should be rendered", () => {
  cy.contains(
    "This is a good question! I don't have the answer to this but I just wanted to say this is awesome :)"
  ).should("exist");
  cy.contains("Me again. Does anyone know the answer?").should("exist");
  cy.contains("Nvm. I see it now!").should("exist");
});

// Scenario: Newly added comment renders under a post when added
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// When the user clicks on a question
// And the user clicks on the "Comments" tab
// And the user clicks on the "Add Comment" button
// When the user fills out and submits the comment form
// Then the new comment should be displayed under the question

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

And("the user logs in", () => {
  cy.contains("Login").click();
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
  cy.get("#login").click();
});

When("the user clicks on a question", () => {
  cy.contains("Quick question about storage on android").click();
});

And("the user clicks on the {string} tab", (tab) => {
  cy.contains(tab).click();
});

And("the user clicks on the {string} button", (btn) => {
  cy.contains(btn).click();
});

When("the user fills out and submits the comment form", () => {
  cy.get("#commentTextInput").type("A new comment");
  cy.contains("Post Comment").click();
});

Then("the new comment should be displayed under the question", () => {
  cy.contains("Comments").click();
  cy.contains("A new comment").should("exist");
});
