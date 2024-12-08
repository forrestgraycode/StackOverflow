import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

// Before(() => {
//     cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
//     cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
// });

// After(() => {
//     cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
// });

// #Search string in question text
// Scenario: Search questions by search string
//     Given The user visits the application "http://localhost:3000"
//     When The user enters "40 million{enter}" in the search bar and presses Enter
//     Then The user should see questions containing the term "40 million"

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When(
  "The user enters {string} in the search bar and presses Enter",
  (textSearch) => {
    cy.get("#searchBar").type(textSearch);
  }
);

Then(
  "The user should see questions containing the term {string}",
  (searchString) => {
    const Q4_DESC = "Object storage for a web application";

    const qTitles = [Q4_DESC];

    cy.get(".postTitle").each(($el, index, $list) => {
      cy.wrap($el).should("contain", qTitles[index]);
    });
  }
);
// #Search a question by tag (t2)
// Scenario: Search questions by tagname
//     Given The user visits the application "http://localhost:3000"
//     When The user enters "[javascript]{enter}" in the search bar and presses Enter
//     Then The user should see all questions tagged with "[javascript]"

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When(
  "The user enters {string} in the search bar and presses Enter",
  (tagSearch) => {
    cy.get("#searchBar").type(tagSearch);
  }
);

Then("The user should see all questions tagged with {string}", (tagSearch) => {
  const Q2_DESC =
    "android studio save string shared preference, start activity and load the saved string";
  const Q1_DESC = "Programmatically navigate using React router";

  const qTitles = [Q2_DESC, Q1_DESC];

  cy.get(".postTitle").each(($el, index, $list) => {
    cy.wrap($el).should("contain", qTitles[index]);
  });
});

// #Search for a question using a search string that has no searched questions returned
// Scenario: Search questions by search string that has no searched questions returned
//     Given The user visits the application "http://localhost:3000"
//     When The user enters "caroline{enter}" in the search bar and presses Enter
//     Then The user should see no questions with that search string

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When(
  "The user enters {string} in the search bar and presses Enter",
  (searchString) => {
    cy.get("#searchBar").type(searchString);
  }
);

Then("The user should see no questions with that search string", () => {
  cy.get(".postTitle").should("have.length", 0);
});

// #Search for a question using a tagname string that has no searched questions returned
// Scenario: Search questions by tagname that has no searched questions returned
//     Given The user visits the application "http://localhost:3000"
//     When The user enters "[caroline]{enter}" in the search bar and presses Enter
//     Then The user should see no questions with that tagname

Given("The user visits the application {string}", (url) => {
  cy.visit(url);
});

When(
  "The user enters {string} in the search bar and presses Enter",
  (tagSearch) => {
    cy.get("#searchBar").type(tagSearch);
  }
);

Then("The user should see no questions with that tagname", () => {
  cy.get(".postTitle").should("have.length", 0);
});
