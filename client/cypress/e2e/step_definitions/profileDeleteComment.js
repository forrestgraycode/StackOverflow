import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

// Scenario: Successful Comment Deletion
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user logs in
//     When the user visits their profile
//     And clicks delete on a comment
//     Then the comment should be removed from their profile and the system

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

And("clicks delete on a comment", () => {
  cy.get(".commentCard").first().contains("Delete").click();
});

Then("the comment should be removed from their profile and the system", () => {
  cy.contains(
    "This is a good question! I don't have the answer to this but I just wanted to say this is awesome :)"
  ).should("not.exist");
});
