import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario: Viewing comments on profile
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user logs in
//     When the user visits their profile
//     Then a list of their comments should be rendered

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

Then("a list of their comments should be rendered", () => {
  cy.contains(
    "This is a good question! I don't have the answer to this but I just wanted to say this is awesome :)"
  ).should("exist");
  cy.contains("Me again. Does anyone know the answer?").should("exist");
  cy.contains("Nvm. I see it now!").should("exist");
});

// Scenario: Make a new comment, that comment should be rendered in user profile
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user logs in
//     When the user visits and comments on a post
//     Then that comment should be displayed in their profile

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

When("the user visits and comments on a post", () => {
  cy.contains("Object storage for a web application").click();
  cy.contains("Comments").click();
  cy.contains("Add Comment").click();
  cy.get("#commentTextInput").type("This is a solid question!");
  cy.contains("Post Comment").click();
});

Then("that comment should be displayed in their profile", () => {
  cy.contains("Profile").click();
  cy.contains("This is a solid question!").should("exist");
});
