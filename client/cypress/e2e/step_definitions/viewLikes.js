import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario: Votes render on a question page
// Given the user has read and write access to the application "http://localhost:3000"
// And the user clicks on a question
// Then a votes count should be rendered
Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

And("the user clicks on a question", () => {
  cy.contains("Quick question about storage on android").click();
});

Then("a votes count should be rendered", () => {
  cy.get(".mx-2").should("exist");
});

// Scenario: Votes count updates after adding a vote
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// When the user clicks on a question
// And the user upvotes and downvotes the post
// Then the count should be updated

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

And("the user upvotes the post", () => {
  cy.get(".plusBtn").click();
  cy.get(".mx-2").should("have.text", "1");
  cy.get(".plusBtn").click();
  cy.get(".mx-2").should("have.text", "0");
  cy.get(".minusBtn").click();
});

Then("the count should be updated", () => {
  cy.get(".mx-2").should("have.text", "-1");
});
