import {
  Given,
  When,
  Then,
  And,
  Before,
  After,
} from "cypress-cucumber-preprocessor/steps";

Before(() => {
  cy.exec(
    "npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so"
  );
  cy.exec(
    "npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so"
  );
});

After(() => {
  cy.exec(
    "npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so"
  );
});

/*
Scenario: Adding an answer successfully
    Given The user has write access to the application "http://localhost:3000"
    And the user logs in
    When the user clicks on a question
    And the user clicks on the "Add Answer" button
    And the user provides an answer to the question
    Then the answer should be visible under the question
*/

Given("The user has write access to the application {string}", (url) => {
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

And("the user clicks on the {string} button", (buttonName) => {
  cy.contains(buttonName).click();
});

And("the user provides an answer to the question", () => {
  cy.get("#answerTextInput").type("Testing test");
  cy.contains("Post Answer").click();
});

Then("the answer should be visible under the question", () => {
  cy.contains("Testing test").should("exist");
});

/* 
Scenario: Attempt to add an answer without required inputs
    Given the user has write access to the application "http://localhost:3000"
    When the user clicks on a question
    And the user clicks on the "Add Answer" button
    And the user provides an incomplete answer
    Then error messages should be visible prompting the user to provided required inputs
*/

Given("the user has write access to the application {string}", (url) => {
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

And("the user clicks on the {string} button", (buttonName) => {
  cy.contains(buttonName).click();
});

And("the user provides an incomplete answer", () => {
  cy.contains("Post Answer").click();
});

Then(
  "error messages should be visible prompting the user to provided required inputs",
  () => {
    cy.contains("Answer text cannot be empty").should("exist");
  }
);
