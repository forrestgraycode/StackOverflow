
describe("Verify signup ", () => {
  beforeEach(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    // Seed the database before each test
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
  });

  afterEach(() => {
    // Clear the database after each test
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
  });

  it("Successful sign up", () => {

    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.contains("Sign up here").click();
    cy.get("#username").type("TestNewUser");
    cy.get("#email").type("TestNewUser@gmail.com");
    cy.get("#passwordOne").type("1234");
    cy.get("#passwordTwo").type("1234");
    cy.get("#signup").click();
    cy.contains("Home").should("exist");
  });

  it("No username input", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.contains("Sign up here").click();
    cy.get("#email").type("TestNewUser@gmail.com");
    cy.get("#passwordOne").type("1234");
    cy.get("#passwordTwo").type("1234");
    cy.get("#signup").click();
    cy.contains("Username cannot be empty").should("exist");  
  })

  it("No email input", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.contains("Sign up here").click();
    cy.get("#username").type("TestNewUse");
    cy.get("#passwordOne").type("1234");
    cy.get("#passwordTwo").type("1234");
    cy.get("#signup").click();
    cy.contains("Email cannot be empty").should("exist");    
  })

  it("No password inputs", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.contains("Sign up here").click();
    cy.get("#email").type("TestNewUser@gmail.com");
    cy.get("#username").type("TestNewUser");
    cy.get("#signup").click();
    cy.contains("Password cannot be empty").should("exist");
    cy.contains("Password confirm cannot be empty").should("exist");
  })

  it("Create with existing credentials", () => {
    cy.visit("http://localhost:3000");
    cy.contains("Login").click();
    cy.contains("Sign up here").click();
    cy.get("#username").type("User1");
    cy.get("#email").type("TestNewUser@gmail.com");
    cy.get("#passwordOne").type("1234");
    cy.get("#passwordTwo").type("1234");
    cy.get("#signup").click();
    cy.contains("User with credentials already exists. Try again.").should("exist");
  })
});