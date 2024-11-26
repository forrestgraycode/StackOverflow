describe('Page Load', () => {
    it('should load https://localhost:3000 within 5 seconds and have 1000 ".postTitle" elements', () => {
      // Visit the page you want to test
      cy.visit('http://localhost:3000', {
        // Set the timeout to 5 seconds
        timeout: 5000 
      });
  
      // After ensuring the page is loaded, check if the number of ".postTitle" elements equals 5000
      cy.get('.postTitle', { timeout: 5000 }).should('have.length', 1000);
    });
  });
  