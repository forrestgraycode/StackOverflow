import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Scenario Outline: View all questions in order
//     Given the user visits the application "http://localhost:3000"
//     When the user selects the "<currentOrder>" filter
//     Then the user should see all the questions sorted in "<currentOrder>" order

//     Examples:
//       | currentOrder |
//       | Newest       |
//       | Active   |

Given("the user visits the application {string}", (url) => {
  cy.visit(url);
});

When("the user selects the {string} filter", (currentOrder) => {
  cy.contains(currentOrder).click();
});

Then(
  "the user should see all the questions sorted in {string} order",
  (currentOrder) => {
    const expectedOrderQuestions = {
      Newest: [
        "Quick question about storage on android",
        "Object storage for a web application",
        "android studio save string shared preference, start activity and load the saved string",
        "Programmatically navigate using React router",
      ],
      Active: [
        "Programmatically navigate using React router",
        "android studio save string shared preference, start activity and load the saved string",
        "Quick question about storage on android",
        "Object storage for a web application",
      ],
    };
    cy.get(".postTitle").each(($el, index) => {
      cy.wrap($el).should(
        "contain",
        expectedOrderQuestions[currentOrder][index]
      );
    });
  }
);
