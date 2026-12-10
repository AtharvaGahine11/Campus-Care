# CampusCare – Software Testing & Quality Assurance (STQA) Project Documentation

---

## 1. Title Page
- **Project Title**: CampusCare – Student Helpdesk & Complaint Management System (STQA Automation, Performance Testing & CI/CD)
- **Domain**: Academic Campus Grievance & Helpdesk Management
- **Tech Stack**: React + Vite + Tailwind CSS | Node.js + Express + MongoDB | Selenium (Java 21, TestNG, Maven) | Cypress | Apache JMeter | Jenkins CI/CD

---

## 2. Abstract
CampusCare is a full-stack student helpdesk and campus complaint management platform designed around transparent ticket tracking. This STQA project implements a multi-layered quality assurance suite covering functional UI automation (Selenium WebDriver + TestNG), modern single-page end-to-end testing (Cypress), API load and performance testing (Apache JMeter), and automated Continuous Integration (Jenkins Declarative Pipeline).

---

## 3. Introduction
Educational institutions handle hundreds of hostel, IT, classroom, and facility complaints every semester. Without structured tracking and automated verification, regressions in authentication, form validation, or status persistence directly impact student trust. This documentation details the test strategy, automation architecture, execution procedures, and CI/CD integration built for CampusCare.

---

## 4. Problem Statement
Manual testing of login flows, complaint submission forms, role-based access control, and status updates after every code change is slow and error-prone. Additionally, backend APIs require repeatable load verification to measure response times and error rates under concurrent usage.

---

## 5. Objectives
1. Automate five core functional UI scenarios in **Selenium WebDriver (Java 21 + TestNG + Maven)**.
2. Implement an end-to-end SPA workflow in **Cypress**.
3. Measure backend API latency, throughput, and reliability using **Apache JMeter**.
4. Automate linting, production builds, test execution, and report archiving via a **Jenkinsfile**.
5. Provide reproducible documentation and viva preparation materials.

---

## 6. Scope
- **In Scope**: Student login, invalid login handling, student complaint submission & validation, admin status update persistence, API load testing (`/api/auth/login`, `/api/dashboard/student`, `/api/complaints`), and Jenkins pipeline orchestration.
- **Out of Scope**: Destructive stress testing against external MongoDB Atlas clusters or third-party payment/email gateways.

---

## 7. Existing System
Prior to this STQA setup, CampusCare relied on manual browser walkthroughs and ad-hoc API checks without repeatable TestNG suites, headless Cypress E2E specs, JMeter `.jmx` plans, or a Jenkins CI/CD pipeline.

---

## 8. Proposed System
The proposed STQA architecture introduces dedicated `automation/selenium`, `automation/cypress`, `automation/jmeter`, `reports/`, `docs/`, and root `Jenkinsfile` layers isolated from application source code, using stable `data-testid` attributes and environment-driven credentials.

---

## 9. Technology Stack
- **Frontend**: React 19, Vite 8, Tailwind CSS v4, React Router, Axios
- **Backend**: Node.js, Express 5, Mongoose, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`
- **Database**: MongoDB (Atlas with local `mongod` fallback)
- **UI Automation**: Java 21, Maven 3.10+, Selenium WebDriver 4.27.0, TestNG 7.10.2
- **E2E Automation**: Cypress 13.17.0
- **Performance Testing**: Apache JMeter 5.6+
- **CI/CD**: Jenkins Declarative Pipeline

---

## 10. System Architecture
```text
[React/Vite Frontend :5173] ---> (/api proxy) ---> [Express API :5001] ---> [MongoDB]
         ^                                                  ^
         | (Browser UI)                                     | (HTTP/JSON + JWT)
[Selenium TestNG] & [Cypress]                       [Apache JMeter]
         \______________________  _______________________/
                                \/
                        [Jenkins Pipeline]
```

---

## 11. Application Modules
1. **Authentication Module**: Student login (`/login`), Student registration (`/register`), Admin login (`/admin/login`).
2. **Student Module**: Dashboard (`/student/dashboard`), Submit Complaint (`/student/submit`), My Complaints (`/student/complaints`), Complaint Details (`/student/complaints/:id`).
3. **Admin Module**: Control Room (`/admin/dashboard`), Manage Complaints (`/admin/complaints`), Status & Remarks Drawer.

---

## 12. Functional Requirements
- Students can register and log in with role-verified JWT tokens.
- Students can submit complaints with title (min 5 chars), category, priority, and description (min 15 chars).
- Empty or invalid complaint submissions must be blocked with inline validation errors.
- Admins can view all complaints, update status (`Submitted`, `Under Review`, `In Progress`, `Resolved`, `Rejected`), and persist changes to MongoDB.

---

## 13. Non-Functional Requirements
- **Security**: Passwords hashed with `bcryptjs`; protected routes require `Authorization: Bearer <token>` and role authorization (`student` vs `admin`).
- **Performance**: Local API endpoints should respond with 0% errors under conservative concurrent load.
- **Maintainability**: Tests use stable `data-testid` selectors and explicit waits rather than brittle XPaths or `Thread.sleep()`.

---

## 14. Software Testing Strategy
- **Static Analysis**: `oxlint` (`npm run lint`) and `vite build`.
- **Functional UI Testing**: Selenium + TestNG (5 core test classes).
- **E2E Regression**: Cypress (`student-complaint.cy.js`).
- **Performance Testing**: JMeter non-GUI execution with HTML dashboard generation.

---

## 15. Selenium Automation Architecture
- `automation/selenium/pom.xml`: Java 21, Selenium 4.27.0, TestNG 7.10.2, Maven Surefire 3.5.2.
- `automation/selenium/src/test/java/utils/TestConfig.java`: Configurable URLs, credentials, and headless flag.
- `automation/selenium/src/test/java/base/BaseTest.java`: `ChromeDriver` setup, explicit `WebDriverWait`, `byTestId()`, `loginAsStudent()`, `loginAsAdmin()`, and automatic failure screenshot capture.

---

## 16. Five Selenium Test Cases
1. `StudentLoginTest`: Verifies valid student login redirects to `/student/dashboard`.
2. `InvalidLoginTest`: Verifies invalid password displays `login-error` and blocks access.
3. `SubmitComplaintTest`: Submits a unique complaint and verifies it appears in `/student/complaints`.
4. `ComplaintValidationTest`: Submits an empty form and verifies `error-title`, `error-category`, and `error-description`.
5. `AdminStatusUpdateTest`: Creates a deterministic complaint, logs in as admin, updates status to `In Progress`, refreshes, and verifies persistence.

---

## 17. Cypress E2E Testing
- `automation/cypress/cypress.config.js`: Configured with `baseUrl`, `studentEmail`, `studentPassword`, and failure screenshots.
- `automation/cypress/cypress/e2e/student-complaint.cy.js`: Executes Student Login → Submit Complaint → Verify Complaint in My Complaints.

---

## 18. JMeter Performance Testing
- `automation/jmeter/CampusCare_Performance_Test.jmx`: Tests `POST /api/auth/login` (extracts `$.token`), `GET /api/dashboard/student`, and `GET /api/complaints` with HTTP status and JSON payload assertions.

---

## 19. Jenkins CI/CD Pipeline
Root `Jenkinsfile` automates Checkout, Environment Verification, Backend/Frontend dependency installs, Frontend Lint, Production Build, Selenium, Cypress, optional JMeter, JUnit report publishing, and artifact archiving.

---

## 20. Test Execution Procedure
1. Start Backend (`cd backend && npm start`) and Frontend (`cd frontend && npm run dev`).
2. Run Selenium: `cd automation/selenium && mvn clean test`.
3. Run Cypress: `cd automation/cypress && npm install && npm run cy:run`.
4. Run JMeter: `jmeter -n -t automation/jmeter/CampusCare_Performance_Test.jmx -l reports/jmeter-results.jtl -e -o reports/jmeter-html`.

---

## 21. Actual Test Results
- **Frontend Lint (`oxlint`)**: 0 errors (8 warnings across 40 files).
- **Frontend Build (`vite build`)**: Passed in 433 ms.
- **Selenium (`mvn clean test`)**: 5/5 passed (0 failures, 0 errors, 20.12 s).
- **Cypress (`student-complaint.cy.js`, Chrome 159 headless)**: 1/1 passed (5 s).
- **JMeter (`CampusCare_Performance_Test.jmx`, 5 threads, 5s ramp-up, 2 loops)**: 30 samples, 29.9 ms average, 4.5 ms median, 86.8 ms 90th percentile, 7.30 req/s throughput, 0.00% error rate.
- **Jenkins Pipeline**: `Jenkinsfile` created; pipeline execution in a live Jenkins controller is pending manual setup/trigger.

---

## 22. Defect Reporting
Any failed assertion automatically captures a screenshot (`automation/selenium/target/screenshots/` or `automation/cypress/cypress/screenshots/`) and logs the HTTP status/error message for triage.

---

## 23. Limitations
- Local development runs use local MongoDB fallback if MongoDB Atlas IP whitelisting is unavailable.
- Jenkins `testng` publisher step requires the optional TestNG Results plugin; JUnit XML publishing works out of the box.

---

## 24. Conclusion
CampusCare now has a complete, modular STQA suite combining Selenium, Cypress, JMeter, and Jenkins CI/CD, ready for academic demonstration and viva defense.

---

## 25. Future Scope
- Cross-browser Selenium Grid execution (Firefox, Safari, Edge).
- Automated API contract testing with Supertest / Newman.
- Scheduled nightly JMeter trend reporting.

---

## 26. References
1. Selenium WebDriver Documentation — https://www.selenium.dev/documentation/
2. TestNG Documentation — https://testng.org/
3. Cypress Documentation — https://docs.cypress.io/
4. Apache JMeter User Manual — https://jmeter.apache.org/usermanual/
5. Jenkins Pipeline Syntax — https://www.jenkins.io/doc/book/pipeline/

---

## Screenshot Checklist (For Final Submission)
- [ ] **Application Screenshots**: Landing Page, Student Login, Student Dashboard, Submit Complaint, Admin Control Room (`[Insert Screenshot Here]`)
- [ ] **Selenium Execution Screenshots**: Terminal `mvn clean test` summary & `target/surefire-reports/index.html` (`[Insert Screenshot Here]`)
- [ ] **Cypress Execution Screenshots**: Terminal `npm run cy:run` or Cypress Test Runner (`[Insert Screenshot Here]`)
- [ ] **JMeter Aggregate Report Screenshot**: JMeter Summary/Aggregate metrics (`[Insert Screenshot Here]`)
- [ ] **JMeter HTML Dashboard Screenshot**: `reports/jmeter-html/index.html` (`[Insert Screenshot Here]`)
- [ ] **Jenkins Successful Build Screenshot**: Blue Ocean / Stage View green build (`[Insert Screenshot Here]`)
- [ ] **Jenkins Failed Build Screenshot** *(optional)*: Stage View showing failure + archived screenshot (`[Insert Screenshot Here]`)
