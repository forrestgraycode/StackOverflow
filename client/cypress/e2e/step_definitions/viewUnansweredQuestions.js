import { Given, When, Then, Before, After } from 'cypress-cucumber-preprocessor/steps';

Before(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
});

After(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
});
// Scenario: View unanswered questions
//     Given The user visits the application "http://localhost:3000"
//     When The user selects the "Unanswered" filter
//     Then The user should see only questions without any answers
Given('The user visits the application {string}', (url) => {
    cy.visit(url);
});

When('The user selects the {string} filter', (filterName) => {
    cy.contains(filterName).click();
});

Then('The user should see the answers to the question', ()=>{
    // Verify that the answers are visible
    const expectedQuestionsUnanswered = [
    ];
    cy.contains("Unanswered").click();
    cy.get(".postTitle").each(($el, index, $list) => {
      cy.wrap($el).should("contain", expectedQuestionsUnanswered[index]);
    });
});