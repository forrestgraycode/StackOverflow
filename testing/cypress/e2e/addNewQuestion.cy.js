const { Q1_DESC, Q2_DESC, Q3_DESC, Q4_DESC, A1_TXT, A2_TXT } = require('../../../server/data/posts_strings.ts');

describe("Cypress Tests to verify all questions are displayed after creating a new question", () => {
  beforeEach(() => {
    // cy.task("stopServer"); // Stop any existing server
    // cy.task("startServer");
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    // Seed the database before each test
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
  });

  afterEach(() => {
    // Clear the database after each test
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
  });

  it('Adds three questions and one answer, then click "Questions", then click unanswered button, verifies the sequence', () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // add a question
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question A");
    cy.get("#formTextInput").type("Test Question A Text");
    cy.get("#formTagInput").type("javascript");
    cy.contains("Post Question").click();

    // add another question
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question B");
    cy.get("#formTextInput").type("Test Question B Text");
    cy.get("#formTagInput").type("javascript");
    cy.contains("Post Question").click();

    // add another question
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question C");
    cy.get("#formTextInput").type("Test Question C Text");
    cy.get("#formTagInput").type("javascript");
    cy.contains("Post Question").click();

    // add an answer to question A
    cy.contains("Test Question A").click();
    cy.contains("Add Answer").click();
    cy.get("#answerTextInput").type("Answer Question A");
    cy.contains("Post Answer").click();

    // go back to main page
    cy.contains("Questions").click();

    // clicks unanswered
    cy.contains("Unanswered").click();
    const qTitles = ["Test Question C", "Test Question B"];
    cy.get(".postTitle").each(($el, index, $list) => {
      cy.wrap($el).should("contain", qTitles[index]);
    });

    cy.contains("Logout").click();
  });

  it('Tries to add a question without an authenticated user logged in', () => {
    cy.visit("http://localhost:3000");

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Unauthorized");
    cy.get("#formTextInput").type("No user");
    cy.get("#formTagInput").type("Authentication");
    cy.contains("Post Question").click();
    cy.contains("You must be logged in to submit a new question").should('exist');
  })

  it('Tries to add a question without a title', () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // try submitting a question without a title
    cy.contains("Ask a Question").click();
    cy.get("#formTextInput").type("No user");
    cy.get("#formTagInput").type("Authentication");
    cy.contains("Post Question").click();
    cy.contains("Title cannot be empty").should('exist');

    cy.contains("Logout").click();
  })

  it('Tries to add a question without text', () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // try submitting a question without text
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("123");
    cy.get("#formTagInput").type("Authentication");
    cy.contains("Post Question").click();
    cy.contains("Question text cannot be empty").should('exist');

    cy.contains("Logout").click();
  })

  it('Tries to add a question without tags', () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // try submitting a question without tags
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("123");
    cy.get("#formTextInput").type("123")
    cy.contains("Post Question").click();
    cy.contains("Should have at least 1 tag").should('exist');

    cy.contains("Logout").click();
  })

  it('Tries to add a question with a tag thats too long', () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // try submitting a question with a tag that's too large
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("123");
    cy.get("#formTextInput").type("123");
    cy.get("#formTagInput").type("11111111111111111111111111111111111111");
    cy.contains("Post Question").click();
    cy.contains("New tag length cannot be more than 20").should('exist');

    cy.contains("Logout").click();
  })

  it('Tries to add a question with too many tags', () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // try submitting a question with a tag that's too large
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("123");
    cy.get("#formTextInput").type("123");
    cy.get("#formTagInput").type("1 1 1 1 1 1 1 1 1 1");
    cy.contains("Post Question").click();
    cy.contains("Cannot have more than 5 tags").should('exist');

    cy.contains("Logout").click();
  })

  it("Adds multiple questions one by one and displays them in All Questions", () => {
    cy.visit("http://localhost:3000");

    //login a user 
    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    // Add multiple questions
    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question 1");
    cy.get("#formTextInput").type("Test Question 1 Text");
    cy.get("#formTagInput").type("javascript");
    cy.contains("Post Question").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question 2");
    cy.get("#formTextInput").type("Test Question 2 Text");
    cy.get("#formTagInput").type("react");
    cy.contains("Post Question").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question 3");
    cy.get("#formTextInput").type("Test Question 3 Text");
    cy.get("#formTagInput").type("java");
    cy.contains("Post Question").click();

    // verify the presence of multiple questions in most recently added order.
    cy.contains("Fake Stack Overflow");
    const qTitles = [
      "Test Question 3",
      "Test Question 2",
      "Test Question 1",
      Q4_DESC,
      Q3_DESC,
      Q2_DESC,
      Q1_DESC,
    ];
    cy.get(".postTitle").each(($el, index, $list) => {
      cy.wrap($el).should("contain", qTitles[index]);
    });

    // verify that when clicking "Unanswered", the unanswered questions are shown
    cy.contains("Unanswered").click();
    const qTitlesUnanswered = [
      "Test Question 3",
      "Test Question 2",
      "Test Question 1",
    ];
    cy.get(".postTitle").each(($el, index, $list) => {
      cy.wrap($el).should("contain", qTitlesUnanswered[index]);
    });

    cy.contains("Logout").click();
  });

  it("Ask a Question creates and displays expected meta data", () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Test Question Q1");
    cy.get("#formTextInput").type("Test Question Q1 Text T1");
    cy.get("#formTagInput").type("javascript");
    cy.contains("Post Question").click();
    cy.contains("Fake Stack Overflow");
    cy.contains("5 questions");
    cy.contains("User1").should('exist');
    cy.contains("asked 0 seconds ago").should('exist');

    cy.contains("Logout").click();
  });

  it('Clicking on a new tag from a new question takes user to the tag result with that question', () => {
    cy.visit("http://localhost:3000");

    cy.contains("Login").click();
    cy.get("#username").type("User1");
    cy.get("#password").type("1@2@3@4");
    cy.get("#login").click();

    cy.contains("Ask a Question").click();
    cy.get("#formTitleInput").type("Tag Test");
    cy.get("#formTextInput").type("Testing new tag");
    cy.get("#formTagInput").type("NewTag");
    cy.contains("Post Question").click();

    cy.contains("NewTag").click();
    cy.contains("1 questions").should('exist');
    cy.contains("Tag Test").should('exist');

    cy.contains("Logout").click();
  })

});