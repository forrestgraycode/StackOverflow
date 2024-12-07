describe("Cypress Tests to verify comment creation logic and behavior", () => {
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

  it("Created new comment should be displayed in the comment tab page", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Quick question about storage on android").click();
    cy.contains("Comments").click();
    cy.contains("Add Comment").click();
    cy.get("#commentTextInput").type("Test Comment");
    cy.contains("Post Comment").click();
    cy.contains("Comments").click();
    cy.contains("Test Comment").should("exist");
    cy.contains("User1").should("exist");
    cy.contains("0 seconds ago").should("exist");

    cy.contains("Logout").click();
  });

  it("Comment text is mandatory in creating a new comment", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Quick question about storage on android").click();
    cy.contains("Comments").click();
    cy.contains("Add Comment").click();
    cy.contains("Post Comment").click();
    cy.contains("Comment text cannot be empty").should("exist");

    cy.contains("Logout").click();
  });

  it("User should be mandatory for creating a new comment", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Quick question about storage on android").click();
    cy.contains("Comments").click();
    cy.contains("Add Comment").click();
    cy.get("#commentTextInput").type("New comment");
    cy.contains("Post Comment").click();
    cy.contains("You must be logged in to submit a new comment").should('exist');
  });
});
