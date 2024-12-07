import { Given, When, Then, Before, After } from 'cypress-cucumber-preprocessor/steps';

Before(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
    cy.exec("npm run --prefix ../server populate_db mongodb://127.0.0.1:27017/fake_so");
});

After(() => {
    cy.exec("npm run --prefix ../server remove_db mongodb://127.0.0.1:27017/fake_so");
});

// Scenario: View tags and associated question counts
// Given The user visits the application "http://localhost:3000"
// When The user navigates to the "Tags" page
// Then The user should see all tags with their associated question counts

Given('The user visits the application {string}', (url) => {
    cy.visit(url);
});

When('The user navigates to the {string} page', (pageName) => {
    cy.contains(pageName).click();
});

Then('The user should see all tags with their associated question counts', () => {
    cy.get(".tag_list").each((tag) => {
        cy.wrap(tag).find(".tag_name").should('not.be.empty');
        cy.wrap(tag).find(".tag_count").should('not.be.empty');
    });
});
