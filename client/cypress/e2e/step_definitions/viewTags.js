import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario: View tags and associated question counts
// Given The user visits the application "http://localhost:3000"
// When The user navigates to the "Tags" page
// Then The user should see all tags with their associated question counts

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When("The user navigates to the {string} page", (pageName) => {
  cy.contains(pageName).click();
});

Then(
  "The user should see all tags with their associated question counts",
  () => {
    cy.get(".tag_list").each((tag) => {
      cy.wrap(tag).find(".tag_name").should("not.be.empty");
      cy.wrap(tag).find(".tag_count").should("not.be.empty");
    });
  }
);

// Scenario: View questions for a specific tag
// Given the user visits the application "http://localhost:3000"
// When the user navigates to the "Tags" page
// And the user clicks on the "javascript" tag
// Then the questions associated with that tag should be displayed

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When("the user navigates to the {string} page", (tab) => {
  cy.contains(tab).click();
});

And("the user clicks on the {string} tag", (tag) => {
  cy.contains(tag).click();
});

Then("the questions associated with that tag should be displayed", () => {
  cy.contains(
    "android studio save string shared preference, start activity and load the saved string"
  ).should("exist");
  cy.contains("Programmatically navigate using React router").should("exist");
});

// Scenario: Newly created tag should appear in tags page
//   Given the user visits the application "http://localhost:3000"
//   And the user logs in
//   And the user creates a question with a new tag
//   Then the tag should appear on the tags page

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

And("the user logs in", () => {
  cy.contains("Login").click();
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
  cy.get("#login").click();
});

And("the user creates a question with a new tag", () => {
  cy.contains("Ask a Question").click();
  cy.get("#formTitleInput").type("New Question");
  cy.get("#formTextInput").type("New!");
  cy.get("#formTagInput").type("New");
  cy.contains("Post Question").click();
});

Then("the tag should appear on the tags page", () => {
  cy.contains("Tags").click();
  cy.contains("New").should("exist");
});
