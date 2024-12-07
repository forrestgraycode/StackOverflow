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

    it("Navigating to edit should render the edit form", () => {
        cy.visit("http://localhost:3000");
  
        cy.contains("Login").click();
        cy.get("#username").type("User1");
        cy.get("#password").type("1@2@3@4");
        cy.get("#login").click();
    
        cy.contains("Profile").click();
  
        cy.get(".commentCard").eq(2).contains("Edit").click();
        cy.get("#editCommentTextInput").should("exist"); 
    })
  
    it("Creates a new comment then edits it in the user profile", () => {
      cy.visit("http://localhost:3000");
  
      cy.contains("Login").click();
      cy.get("#username").type("User1");
      cy.get("#password").type("1@2@3@4");
      cy.get("#login").click();
  
      cy.contains("Profile").click();

      cy.get(".commentCard").eq(2).contains("Edit").click();
      
      cy.get("#editCommentTextInput").clear().type("I am edited.");
      cy.contains("Submit Changes").click();

      cy.contains("I am edited").should("exist");

      cy.contains("Logout").click();
    });

    it("Tries to submit an empty edited comment, error should be rendered", () => {
        cy.visit("http://localhost:3000");
  
      cy.contains("Login").click();
      cy.get("#username").type("User1");
      cy.get("#password").type("1@2@3@4");
      cy.get("#login").click();
  
      cy.contains("Profile").click();

      cy.get(".commentCard").eq(2).contains("Edit").click();
      
      cy.get("#editCommentTextInput").clear();
      cy.contains("Submit Changes").click();

      cy.contains("Body text is required").should("exist");

      cy.contains("Logout").click();
    });

    it("Cancelling an edit should return to profile page", () => {
        cy.visit("http://localhost:3000");
  
      cy.contains("Login").click();
      cy.get("#username").type("User1");
      cy.get("#password").type("1@2@3@4");
      cy.get("#login").click();
  
      cy.contains("Profile").click();

      cy.get(".commentCard").eq(2).contains("Edit").click();
      
      cy.get("#editCommentTextInput").clear().type("I am edited.");
      cy.contains("Cancel").click();

      cy.contains("User Profile: User1").should("exist");

      cy.contains("Logout").click();
    })
  });