import { Given, When, Then, And } from 'cypress-cucumber-preprocessor/steps';
const Q1_DESC = 'Programmatically navigate using React router';

const A1_TXT =
    "React Router is mostly a wrapper around the history library. history handles interaction with the browser's window.history for you with its browser and hash histories. It also provides a memory history which is useful for environments that don't have a global history. This is particularly useful in mobile app development (react-native) and unit testing with Node.";
const A2_TXT =
    "On my end, I like to have a single history object that I can carry even outside components. I like to have a single history.js file that I import on demand, and just manipulate it. You just have to change BrowserRouter to Router, and specify the history prop. This doesn't change anything for you, except that you have your own history object that you can manipulate as you want. You need to install history, the library used by react-router.";

const newAnswer = {
    user: "joym",
    text: "Test Anser 1"
};

function fillAnswerForm(a) {
    if(a.user)
        cy.get("#answerUsernameInput").type(a.user);
    if(a.text)
        cy.get("#answerTextInput").type(a.text);
}


// Scenario: Add a new answer successfully
// Given The user has write access to the application "http://localhost:3000"
// When The user navigates to the existing question "Programmatically navigate using React router"
// And The user clicks the "Answer Question" button
// And The user fills out the answer form with valid details
// And clicks the "Answer Question" button
// Then The user should see the new answer under the question

Given('The user has write access to the application {string}', (url)=> {
    cy.visit(url);
});

When('The user navigates to the existing question {string}', (existingQuestion)=> {
    cy.contains(existingQuestion).click();
});

And('The user clicks the {string} button', (buttonName)=>{
    cy.contains(buttonName).click();
});

And('The user fills out the answer form with valid details', ()=>{
    fillAnswerForm(newAnswer);
});

And('And clicks the {string} button', (buttonName)=>{
    cy.contains(buttonName).click();
});

Then('The user should see the new answer under the question', ()=>{
    cy.get(".answerText").last().should("contain", newAnswer.text);
    cy.get(".answerAuthor").last().should("contain", newAnswer.user);
});


// Scenario Outline: Add a new answer with missing fields
// Given The user has write access to the application "http://localhost:3000"
// When The user navigates to the existing question "Programmatically navigate using React router"
// And The user clicks the "Answer Question" button
// And fills out the necessary fields except "<missingField>"
// And clicks the "Post Answer" button
// Then The user should see an error message "<errorMessage>"
// And the user should see the "Post Answer" button

// Examples:
// | missingField | errorMessage |
// | user | Username cannot be empty |
// | text | Answer text cannot be empty |

Given('The user has write access to the application {string}', (url) => {
    cy.visit(url);
});

When('The user navigates to the existing question {string}', (existingQuestion)=> {
    cy.contains(existingQuestion).click();
});

And('The user clicks the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
});

And('fills out the necessary fields except {string}', (missingField) => {
    let a = {...newAnswer, [missingField]: ''};
    fillAnswerForm(a);
});

And('clicks the {string} button', (buttonName) => {
    cy.contains(buttonName).click();
});

Then('The user should see an error message {string}', (errorMessage) => {
    cy.contains(errorMessage, {matchCase: false});
});

And('the user should see the {string} button', (buttonName) => {
    cy.contains(buttonName);
});