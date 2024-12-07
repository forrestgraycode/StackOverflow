describe("Cypress Tests to verify editing a question through the user profile", () => {
  beforeEach(() => {
    cy.exec(
      "npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so"
    );
    // Seed the database before each test
    cy.exec(
      "npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so"
    );
  });

  afterEach(() => {
    // Clear the database after each test
    cy.exec(
      "npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so"
    );
  });

  it("Creates a new question then edits it in the user profile", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question A");
    cy.get("#formTextInput").type("Test Question A Text");
    cy.get("#formTagInput").type("test1 test2 test3");
    cy.contains("Post Question").click();
    cy.contains("Profile").click();
    cy.get("#profileQuestionCard").first().contains("Edit").click();
    cy.get("#editQuestionTitleInput").type("Edited");
    cy.get("#editQuestionTextInput").type("New text");
    cy.contains("Submit Changes").click();

    cy.contains("New text").should("exist");
    cy.contains("Edited").should("exist");

    cy.contains("Logout").click();
  });

  it("Edit a question with an empty title should render error text", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question A");
    cy.get("#formTextInput").type("Test Question A Text");
    cy.get("#formTagInput").type("test1 test2 test3");
    cy.contains("Post Question").click();
    cy.contains("Profile").click();
    cy.get("#profileQuestionCard").first().contains("Edit").click();
    cy.get("#editQuestionTitleInput").clear();
    cy.get("#editQuestionTextInput").type("New text");
    cy.contains("Submit Changes").click();

    cy.contains("Title text is required").should("exist");
    cy.contains("Logout").click();
  });

  it("Edit a question with empty text should render error text", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question A");
    cy.get("#formTextInput").type("Test Question A Text");
    cy.get("#formTagInput").type("test1 test2 test3");
    cy.contains("Post Question").click();
    cy.contains("Profile").click();
    cy.get("#profileQuestionCard").first().contains("Edit").click();
    cy.get("#editQuestionTitleInput").type("123");
    cy.get("#editQuestionTextInput").clear();
    cy.contains("Submit Changes").click();

    cy.contains("Body text is required").should("exist");
    cy.contains("Logout").click();
  });

  it("Cancelling an edit should return to the profile page", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question A");
    cy.get("#formTextInput").type("Test Question A Text");
    cy.get("#formTagInput").type("test1 test2 test3");
    cy.contains("Post Question").click();
    cy.contains("Profile").click();
    cy.get("#profileQuestionCard").first().contains("Edit").click();
    cy.contains("Cancel").click();

    cy.contains("User Profile: User1").should("exist");
  })
});
