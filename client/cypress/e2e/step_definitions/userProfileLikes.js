import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario: Liked posts rendered on user profile
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user logs in
//     When the user visits their profile
//     Then a list of their liked posts should be rendered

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

Then('a list of their liked posts should be rendered', () => {
    cy.contains("Programmatically navigate using React router").should('exist');
    cy.contains("Object storage for a web application").should('exist');
})

// Scenario: Like a new post, that post should be rendered in user profile
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user logs in
//     When the user visits and likes a post
//     Then that post should be displayed in their profile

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

  When('the user visits and likes a post', () => {
    cy.contains('Quick question about storage on android').click();
    cy.get(".plusBtn").click();
    cy.contains("Profile").click();
  })

  Then('that post should be displayed in their profile', () => {
    cy.contains("Quick question about storage on android").should('exist');
  })


