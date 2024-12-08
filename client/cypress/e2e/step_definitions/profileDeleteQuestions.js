import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

// Scenario: Successful delete of a question
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// And the user creates a new question
// When the user visits their profile
// And clicks delete on the question
// Then the question should be removed from the profile and system

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("the user logs in", () => {
  cy.contains("Login").click();
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
  cy.get("#login").click();
});

And("the user creates a new question", () => {
  cy.contains("Ask a Question").click();
  cy.get("#formTitleInput").type("Test Question");
  cy.get("#formTextInput").type("Test text");
  cy.get("#formTagInput").type("TestTag");
  cy.contains("Post Question").click();
});

When("the user visits their profile", () => {
  cy.contains("Profile").click();
});

And("clicks delete on the question", () => {
  cy.get("#profileQuestionCard").first().contains("Delete").click();
});

Then("the question should be removed from the profile and system", () => {
  cy.contains("Test Question").should("not.exist");
});
