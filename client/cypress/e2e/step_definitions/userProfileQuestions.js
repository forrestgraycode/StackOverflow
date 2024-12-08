import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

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

When("the user visits their profile", () => {
  cy.contains("Profile").click();
});

Then("text should be displayed that no questions exist for the user", () => {
  cy.contains("No questions available").should("exist");
});

// Scenario: Profile displays a list of the user's questions
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user logs in
//     And the user creates a new question
//     When the user visits their profile
//     Then a list of their questions should be displayed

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

Then("a list of their questions should be displayed", () => {
  cy.contains("Test Question").should("exist");
});
