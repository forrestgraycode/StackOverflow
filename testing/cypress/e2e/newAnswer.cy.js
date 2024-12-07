
describe("Cypress Tests to verify answer creation logic and behavior", () => {
  beforeEach(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    // Seed the database before each test
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
  });

  afterEach(() => {
    // Clear the database after each test
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
  });

  it("Created new answer should be displayed in the answers tab page", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Quick question about storage on android").click();
    cy.contains("Add Answer").click();
    cy.get("#answerTextInput").type("Test Answer");
    cy.contains("Post Answer").click();
    cy.contains("Test Answer").should('exist');
    cy.contains("User1").should('exist');
    cy.contains("0 seconds ago").should('exist');

    cy.contains("Logout").click();
  });

  it("Answer is mandatory when creating a new answer", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
    cy.contains("Quick question about storage on android").click();
    cy.contains("Add Answer").click();
    cy.contains("Post Answer").click();
    cy.contains("Answer text cannot be empty");

    cy.contains("Logout").click();
  });

  it('User is mandatory when creating a new answer', () => {
    cy.visit("http://localhost:3000");
    cy.contains("Quick question about storage on android").click();
    cy.contains("Add Answer").click();
    cy.get("#answerTextInput").type("123");
    cy.contains("Post Answer").click();
    cy.contains("You must be logged in to submit a new comment").should('exist');
  })

  it('Verifies adding an answer to a question makes it active', () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();
    
    cy.contains("Object storage for a web application").click();
    cy.contains("Add Answer").click();
    cy.get("#answerTextInput").type("Activity");
    cy.contains("Post Answer").click();
    cy.contains("Questions").click();
    cy.contains("Active").click();

    cy.get(".postTitle").first().should('have.text', "Object storage for a web application")

    cy.contains("Logout").click();
  });

  it('Verifies navigating to the comments tab, then back to the answers tab renders expected content', () => {
    cy.visit("http://localhost:3000");
    cy.contains("Object storage for a web application").click();
    cy.contains("Comments").click();
    cy.contains("Answers").click();
    cy.contains("Storing content as BLOBs in databases.").should("exist");
    cy.contains("Add Answer").should("exist");

  })

});