# CampusCare Cypress E2E Test Report

## Test Environment
- **Framework**: Cypress 13.17.0
- **Project Path**: `automation/cypress`
- **Target URL**: `http://localhost:5173`
- **Spec File**: `automation/cypress/cypress/e2e/student-complaint.cy.js`

## Scenario Covered
- **Student Login → Submit Complaint → Verify Complaint in My Complaints**

## Execution Commands
- Headless CI run:
  ```bash
  cd automation/cypress
  npm install
  npm run cy:run
  ```
- Interactive GUI runner:
  ```bash
  cd automation/cypress
  npm run cy:open
  ```

## Execution Results
Executed in Chrome 159 (headless) against Vite dev server + Express backend:

- **Total Specs**: 1 (`student-complaint.cy.js`)
- **Passed**: 1
- **Failed**: 0
- **Duration**: 5 seconds (`5687 ms`)

## Artifacts
- Failure Screenshots: `automation/cypress/cypress/screenshots/`
