describe("Cypress Tests to verify user profile content", () => {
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

  it("Question rendered on user profile after user submits a question", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Testing");
    cy.get("#formTextInput").type("Tested");
    cy.get("#formTagInput").type("Test");
    cy.contains("Post Question").click();

    cy.contains("Profile").click();
    cy.contains("Testing").should("exist");
  });

  it("Comments and likes are rendered in user profile", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
    cy.contains("Profile").click();

    cy.contains("This is a good question! I don't have the answer to this but I just wanted to say this is awesome :)").should("exist");
    cy.contains("Me again. Does anyone know the answer?").should("exist");
    cy.contains("Nvm. I see it now!").should("exist");

    cy.contains("Programmatically navigate using React router").should("exist");
    cy.contains("Object storage for a web application").should("exist");
  });

  it("New comment rendered on profile after creation", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Quick question about storage on android").click();
    cy.contains("Comments").click();
    cy.contains("Add Comment").click();

    cy.get("#commentTextInput").type("A new comment");
    cy.contains("Post Comment").click();

    cy.contains("Profile").click();

    cy.contains("A new comment").should("exist");
  })

  it("New like rendered on profile after creation", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Quick question about storage on android").click();
    cy.get(".plusBtn").click();

    cy.contains("Profile").click();

    cy.contains("Quick question about storage on android").should("exist");
  })
});
