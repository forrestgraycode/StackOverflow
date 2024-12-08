import {
  Given,
  When,
  Then,
  And
} from "cypress-cucumber-preprocessor/steps";

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

When("the user clicks on the {string} button", (btn) => {
  cy.contains(btn).click();
});

And("the user provides their credentials", () => {
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
});

And("the user submits the login request", () => {
  cy.get("#login").click();
});

Then("the user should be redirected to the {string} page", (title) => {
  cy.contains(title).should("exist");
});

And("the {string} button should be visible", (btn) => {
  cy.contains(btn).should("exist");
});

// Scenario: Signing up as a new user
//     Given the user has read and write access to the application "http://localhost:3000"
//     And the user navigates to the signup form
//     And the user does not have an existing account on the platform
//     When the user inputs information to create a new account and submits
//     Then a new account should be created for the user
//     And a user session should be created for the user with their new credentials

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("the user navigates to the signup form", () => {
  cy.contains("Login").click();
  cy.contains("Sign up here").click();
});

And("the user does not have an existing account on the platform", () => {
  cy.contains("Profile").should("not.exist");
});

When("the user inputs information to create a new account and submits", () => {
  cy.get("#username").type("NewTestUser");
  cy.get("#email").type("NewTestEmail@gmail.com");
  cy.get("#passwordOne").type("123");
  cy.get("#passwordTwo").type("123");
  cy.get("#signup").click();
});

Then("a new account should be created for the user", () => {
  cy.contains("Profile").should("exist").click();
});

And(
  "a user session should be created for the user with their new credentials",
  () => {
    cy.contains("User Profile: NewTestUser").should("exist");
  }
);

// Scenario: Creating a Question (1)
//     Given the user has read and write access to the application "http://localhost:3000"
//     And that user has not signed in or authenticated their presence on the platform
//     When the user tries to submit a new question
//     Then the user should be prompted to sign in, so they can be authenticated

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And(
  "that user has not signed in or authenticated their presence on the platform",
  () => {
    cy.contains("Profile").should("not.exist");
  }
);

When("the user tries to submit a new question", () => {
  cy.contains("Ask a Question").click();
  cy.get("#formTitleInput").type("Test");
  cy.get("#formTextInput").type("Test");
  cy.get("#formTagInput").type("Test");
  cy.contains("Post Question").click();
});

Then(
  "the user should be prompted to sign in, so they can be authenticated",
  () => {
    cy.contains("You must be logged in to submit a new question").should(
      "exist"
    );
  }
);

// Scenario: Creating a Question (2)
//     Given the user has read and write access to the application "http://localhost:3000"
//     And that user has signed in and authenticated their presence on the platform
//     When the user tries to submit a new question into the application
//     Then the question should be created

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And(
  "that user has signed in and authenticated their presence on the platform",
  () => {
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
  }
);

When("the user tries to submit a new question into the application", () => {
  cy.contains("Ask a Question").click();
  cy.get("#formTitleInput").type("Test Question Title");
  cy.get("#formTextInput").type("Test");
  cy.get("#formTagInput").type("Test");
  cy.contains("Post Question").click();
});

Then("the question should be created", () => {
  cy.contains("Test Question Title").should("exist");
});

// Scenario: Creating an Answer (1)
// Given the user has read and write access to the application "http://localhost:3000"
// And that user has not signed in
// When that user tries to submit a new answer
// Then they should be prompted to login so they can be authenticated
Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("that user has not signed in", () => {
  cy.contains("Profile").should("not.exist");
});

When("that user tries to submit a new answer", () => {
  cy.contains("Quick question about storage on android").click();
  cy.contains("Add Answer").click();
  cy.get("#answerTextInput").type("Answered.");
  cy.contains("Post Answer").click();
});

Then("they should be prompted to login so they can be authenticated", () => {
  cy.contains("You must be logged in to submit a new comment");
});

// Scenario: Creating an Answer (2)
// Given the user has read and write access to the application "http://localhost:3000"
// And that user has signed in
// When that user tries to submit a new answer
// Then the user should be allowed to create a new answer
Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And(
  "that user has signed in and authenticated their presence on the platform",
  () => {
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
  }
);

When("the user tries to submit a new answer", () => {
  cy.contains("Quick question about storage on android").click();
  cy.contains("Add Answer").click();
  cy.get("#answerTextInput").type("Answered.");
  cy.contains("Post Answer").click();
});

Then("the user should be allowed to create a new answer", () => {
  cy.contains("Answered").should("exist");
});

// Scenario: Creating a like/dislike (1)
// Given the user has read and write access to the application "http://localhost:3000"
// And that user has not signed in
// When that user tries to like or dislike a question
// Then the user should be prompted to login, so they can be authenticated
Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("that user has not signed in", () => {
  cy.contains("Profile").should("not.exist");
});

When("that user tries to like or dislike a question", () => {
  cy.contains("Quick question about storage on android").click();
  cy.get(".plusBtn").click();
});

Then(
  "the user should be prompted to login, so they can be authenticated",
  () => {
    cy.on("window:alert", (text) => {
      expect(text).to.equal("This is an alert message");
    });
    cy.get(".votesCount").contains("0").should("exist");
  }
);

// Scenario: Creating a like/dislike (2)
// Given the user has read and write access to the application "http://localhost:3000"
// And that user has signed in
// When that user tries to like or dislike a question
// Then the user should be able to complete the operation
Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("that user has signed in", () => {
  cy.contains("Login").click();
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
  cy.get("#login").click();
});

When("that user tries to like or dislike a question", () => {
  cy.contains("Quick question about storage on android").click();
  cy.get(".plusBtn").click();
});

Then("the user should be able to complete the operation", () => {
  cy.get(".votesCount").contains("1").should("exist");
});

// Scenario: Creating a Comment (1)
// Given the user has read and write access to the application "http://localhost:3000"
// And that user has not signed in
// When the user tries to submit a new comment
// Then the user should be prompted to login, so they can be authenticated for commenting

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("that user has not signed in", () => {
  cy.contains("Profile").should("not.exist");
});

When("the user tries to submit a new comment", () => {
  cy.contains("Quick question about storage on android").click();
  cy.contains("Comments").click();
  cy.contains("Add Comment").click();
  cy.get("#commentTextInput").type("Invalid");
  cy.contains("Post Comment").click();
});

Then(
  "the user should be prompted to login, so they can be authenticated for commenting",
  () => {
    cy.contains("You must be logged in to submit a new comment").should(
      "exist"
    );
  }
);

// Scenario: Creating a Comment (2)
//     Given the user has read and write access to the application "http://localhost:3000"
//     And that user has signed in
//     When the user tries to submit a new comment
//     Then the operation should succeed

Given(
  "the user has read and write access to the application {string}",
  (url) => {
    cy.visit(url);
  }
);

And("that user has signed in", () => {
  cy.contains("Login").click();
  cy.get("#username").type("User1");
  cy.get("#password").type("1@2@3@4");
  cy.get("#login").click();
});

When("the user tries to submit a new comment", () => {
  cy.contains("Quick question about storage on android").click();
  cy.contains("Comments").click();
  cy.contains("Add Comment").click();
  cy.get("#commentTextInput").type("Invalid");
  cy.contains("Post Comment").click();
});

Then("the operation should succeed", () => {
  cy.contains("Comments").click();
  cy.contains("Invalid").should("exist");
});
