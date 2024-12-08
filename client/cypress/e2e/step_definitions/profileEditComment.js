import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

// Scenario: Successful edit
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// When the user visits their profile
// And clicks edit on a comment
// When they fill out and submit the comment form
// Then the comment is updated and displayed with the new content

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

And("clicks edit on a comment", () => {
  cy.get(".commentCard").first().contains("Edit").click();
});

When("they fill out and submit the comment form", () => {
  cy.get("#editCommentTextInput").clear().type("I am an edited comment");
  cy.contains("Submit Changes").click();
});

Then("the comment is updated and displayed with the new content", () => {
  cy.contains("I am an edited comment").should("exist");
});

// Scenario: Empty update value:
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// When the user visits their profile
// And clicks edit on a comment
// And submits the form with an empty text input
// Then an error message should be displayed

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

And("clicks edit on a comment", () => {
  cy.get(".commentCard").first().contains("Edit").click();
});

And("submits the form with an empty text input", () => {
  cy.get("#editCommentTextInput").clear();
  cy.contains("Submit Changes").click();
});

Then("an error message should be displayed", () => {
  cy.contains("Body text is required").should("exist");
});

// Scenario: Cancel edit returns to profile
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// When the user visits their profile
// And clicks edit on a comment
// Then clicks the cancel button
// Then they should be returned to their profile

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

And("clicks edit on a comment", () => {
  cy.get(".commentCard").first().contains("Edit").click();
});

Then("clicks the cancel button", () => {
  cy.contains("Cancel").click();
});

Then("they should be returned to their profile", () => {
  cy.contains("User Profile: User1").should("exist");
});
