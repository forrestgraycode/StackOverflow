import { Given, When, Then, Before, After } from 'cypress-cucumber-preprocessor/steps';

Before(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
});

After(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
});

// Scenario: View answers for a question
//     Given The user visits the application "http://localhost:3000"
//     When The user clicks on a question with answers
//     Then The user should see the answers to the question

Given('The user visits the application {string}', (url) => {
    cy.visit(url);
});

When('The user clicks on a question with answers', ()=>{
    const Q3_DESC = 'Object storage for a web application'
    cy.contains(Q3_DESC).click();
});

Then('The user should see the answers to the question', ()=>{
    // Verify that the answers are visible
    const expectedAnswers = [
        "Storing content as BLOBs in databases.",
        "Using GridFS to chunk and store content.",
    ];
    cy.get(".answerText").each(($el, index) => {
        expect($el.text()).to.equal(expectedAnswers[index]);
    });
});