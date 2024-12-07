describe("Cypress Tests to verify editing a question through the user profile", () => {
  beforeEach(() => {
    cy.exec(
      "npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so"
    );
    // Seed the database before each test
    cy.exec(
      "npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so"
    ).then(() => cy.wait(1000));
  });

  afterEach(() => {
    // Clear the database after each test
    cy.exec(
      "npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so"
    );
  });

  it("Creating and then deleting a question", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();

    cy.get("#formTitleInput").type("Test Question A");
    cy.get("#formTextInput").type("Test Question A Text");
    cy.get("#formTagInput").type("javascript");
    cy.contains("Post Question").click();

    cy.contains("Profile").click();

    cy.contains("Test Question A").should("exist");
    cy.get("#profileQuestionCard").first().contains("Delete").click();
    cy.contains("Test Question A").should("not.exist");
  });

  it("Deleting a comment", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Profile").click();

    cy.get(".commentCard").first().contains("Delete").click();
    cy.contains(
      "This is a good question! I dont't have the answer to this but I just wanted to say this is awesome :)"
    ).should("not.exist");
  });
});
