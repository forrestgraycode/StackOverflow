import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

// Scenario: Successful edit of a question
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// And the user creates a new question
// When the user visits their profile
// And clicks edit on the question
// And fills out the edit form
// When they submit the form the question should be updated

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

And("clicks edit on the question", () => {
  cy.get("#profileQuestionCard").first().contains("Edit").click();
});

And("fills out the edit form", () => {
  cy.get("#editQuestionTitleInput").clear().type("321");
  cy.get("#editQuestionTextInput").clear().type("321");
  cy.contains("Submit Changes").click();
});

When("they submit the form the question should be updated", () => {
  cy.contains("321").should("exist");
});

// Scenario: Invalid edit form title input
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// And the user creates a new question
// When the user visits their profile
// And clicks edit on the question
// And submits an empty value for title
// Then an error message should render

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

And("clicks edit on the question", () => {
  cy.get("#profileQuestionCard").first().contains("Edit").click();
});

And("submits an empty value for title", () => {
  cy.get("#editQuestionTitleInput").clear();
  cy.get("#editQuestionTextInput").clear().type("321");
  cy.contains("Submit Changes").click();
});

Then("an error message should render", () => {
  cy.contains("Title text is required").should("exist");
});

// Scenario: Invalid edit form text input
// Given the user has read and write access to the application "http://localhost:3000"
// And the user logs in
// And the user creates a new question
// When the user visits their profile
// And clicks edit on the question
// And submits an empty value for text
// Then an error message should appear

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

And("clicks edit on the question", () => {
  cy.get("#profileQuestionCard").first().contains("Edit").click();
});

And("submits an empty value for text", () => {
  cy.get("#editQuestionTitleInput").clear().type("321");
  cy.get("#editQuestionTextInput").clear();
  cy.contains("Submit Changes").click();
});

Then("an error message should appear", () => {
  cy.contains("Body text is required").should("exist");
});
