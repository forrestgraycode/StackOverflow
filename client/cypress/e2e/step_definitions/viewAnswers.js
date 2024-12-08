import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario: View answers for a question
//     Given The user visits the application "http://localhost:3000"
//     When The user clicks on a question with answers
//     Then The user should see the answers to the question

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When("The user clicks on a question with answers", () => {
  const Q3_DESC = "Object storage for a web application";
  cy.contains(Q3_DESC).click();
});

Then("The user should see the answers to the question", () => {
  // Verify that the answers are visible
  cy.contains("Storing content as BLOBs in databases.").should("exist");
  cy.contains("Using GridFS to chunk and store content.").should("exist");
});

// Scenario: View answers after adding a new answer
//     Given The user visits the application "http://localhost:3000"
//     And the user logs in
//     When the user submits a new answer
//     Then the answer should be rendered under the question

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

And("the user logs in", () => {
  cy.contains("Login").click();
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
  cy.get("#login").click();
});

When("the user submits a new answer", () => {
  cy.contains("Object storage for a web application").click();
  cy.contains("Add Answer").click();
  cy.get("#answerTextInput").type("New answer");
  cy.contains("Post Answer").click();
});

Then("the answer should be rendered under the question", () => {
  cy.contains("New answer").should("exist");
});
