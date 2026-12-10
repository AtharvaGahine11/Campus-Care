describe('CampusCare Student Complaint E2E Flow', () => {
  it('logs in as a student, submits a unique complaint, and verifies it in My Complaints', () => {
    const uniqueTitle = `Cypress Hostel Wi-Fi ${Date.now()}`;
    const description =
      'Automated Cypress E2E check: Block C 2nd floor access point drops packets every 10 minutes.';

    // 1. Visit student login page (skip first-visit intro overlay)
    cy.visit('/login', {
      onBeforeLoad(win) {
        win.sessionStorage.setItem('campuscare_intro_seen', '1');
      },
    });

    // 2. Enter valid student credentials and submit
    cy.get('[data-testid="login-email"]').clear().type(Cypress.env('studentEmail'));
    cy.get('[data-testid="login-password"]').clear().type(Cypress.env('studentPassword'), {
      log: false,
    });
    cy.get('[data-testid="login-submit"]').click();

    // 3. Verify successful login
    cy.url().should('include', '/student/dashboard');
    cy.get('[data-testid="welcome-message"]').should('be.visible');

    // 4. Navigate to complaint submission
    cy.get('[data-testid="quick-submit-complaint"]').click();
    cy.url().should('include', '/student/submit');

    // 5-8. Fill form and submit
    cy.get('[data-testid="complaint-title"]').type(uniqueTitle);
    cy.get('[data-testid="complaint-category"]').select('IT & Technical Support');
    cy.get('[data-testid="complaint-description"]').type(description);
    cy.get('[data-testid="complaint-submit"]').click();

    // 9. Verify success state
    cy.get('[data-testid="submit-success"]').should('be.visible').and('contain.text', 'Ticket');

    // 10-11. Navigate to My Complaints via the UI link and verify newly created complaint row is displayed
    cy.contains('a', 'Go to My Complaints').click();
    cy.url().should('include', '/student/complaints');
    cy.get('[data-testid="search-complaints"]').type(uniqueTitle);
    cy.get('[data-testid="complaints-list"]').should('contain.text', uniqueTitle);
    cy.get('[data-testid="complaint-row"]').first().should('contain.text', uniqueTitle);
  });
});
