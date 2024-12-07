
describe("Verify voting/liking on a question", () => {
    beforeEach(() => {
      cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
      // Seed the database before each test
      cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
    });
  
    afterEach(() => {
      // Clear the database after each test
      cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    });
  
    it("Check for correct voting logic", () => {
      cy.visit("http://localhost:3000");
      cy.contains("Login").click();
      cy.get("#username").type("User1");
      cy.get("#password").type("1@2@3@4");
      cy.get("#login").click();

      cy.contains("Quick question about storage on android").click();

      cy.get(".plusBtn").click();
      cy.get(".votesCount").contains("1");
      cy.get(".plusBtn").click();
      cy.get(".votesCount").contains("0");
      cy.get(".minusBtn").click();
      cy.get(".votesCount").contains("-1");

    });
  });