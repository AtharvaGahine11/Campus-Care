# CampusCare STQA External Viva Questions & Answers

### 1. What is STQA?
**Software Testing and Quality Assurance (STQA)** is the process of verifying and validating that a software application works as intended, meets user requirements, and maintains high reliability, security, and performance before and after release.

### 2. What is software testing?
Software testing is the systematic execution of a program or system with the intent of finding defects and confirming that actual behavior matches expected behavior.

### 3. Verification vs Validation
- **Verification**: "Are we building the product right?" Static checks like code reviews, linting (`oxlint`), and documentation checks without executing the full system.
- **Validation**: "Are we building the right product?" Dynamic execution like Selenium, Cypress, and JMeter tests against the running CampusCare application.

### 4. Functional vs Non-Functional Testing
- **Functional Testing**: Checks *what* the system does (login, complaint submission, validation, admin status update) using Selenium and Cypress.
- **Non-Functional Testing**: Checks *how well* the system performs (response time, throughput, error rate under load) using Apache JMeter.

### 5. What is Selenium?
Selenium is an open-source browser automation framework used to simulate real user interactions (clicking, typing, selecting dropdowns, navigating) across web browsers.

### 6. What is WebDriver?
WebDriver is the W3C-standard API in Selenium that communicates directly with browser drivers (e.g., `ChromeDriver` via Selenium Manager) to control a real browser programmatically.

### 7. What is TestNG?
TestNG ("Test Next Generation") is a Java testing framework providing annotations (`@BeforeMethod`, `@AfterMethod`, `@Test`), assertions (`Assert.assertTrue`), XML suite orchestration (`testng.xml`), and HTML/XML test reports.

### 8. Why Maven?
Maven manages project dependencies (`selenium-java`, `testng`), Java compilation (`Java 21`), and automated test execution via `maven-surefire-plugin` using a single `mvn clean test` command.

### 9. What are assertions?
Assertions are checks (`Assert.assertTrue`, `cy.should`) that compare an observed application state against an expected state. If an assertion fails, the test fails immediately.

### 10. What is an explicit wait?
An explicit wait (`WebDriverWait` + `ExpectedConditions`) pauses test execution only until a specific condition is met (such as an element becoming visible or a URL changing), avoiding flaky fixed `Thread.sleep()` delays.

### 11. What is Cypress?
Cypress is a modern JavaScript end-to-end testing framework that runs inside the browser event loop, offering automatic waiting, time-travel debugging, and simple `npm run cy:run` headless execution.

### 12. Selenium vs Cypress
- **Selenium**: Multi-language (Java/Python/C#), W3C WebDriver protocol, supports cross-browser testing and enterprise CI suites.
- **Cypress**: JavaScript/TypeScript only, executes directly inside the browser context, fast feedback for modern React/Vite SPAs.

### 13. What is end-to-end (E2E) testing?
E2E testing validates a complete user journey from start to finish across UI, API, and database—such as Student Login → Submit Complaint → Verify Complaint in My Complaints.

### 14. What is Apache JMeter?
Apache JMeter is an open-source Java tool for load and performance testing of APIs and web services.

### 15. What is load testing?
Load testing measures how an application behaves under an expected number of concurrent users and requests.

### 16. What are virtual users?
Virtual users (Threads in JMeter) simulate concurrent real users sending requests to the backend API at the same time.

### 17. What is ramp-up time?
Ramp-up time is the duration (in seconds) over which JMeter gradually starts all configured virtual users so load increases smoothly rather than spiking instantaneously.

### 18. What is throughput?
Throughput is the number of requests processed by the server per unit of time (typically requests/second).

### 19. What is response time?
Response time is the total time elapsed from sending an HTTP request until the complete response is received from the server (measured in milliseconds).

### 20. What is Jenkins?
Jenkins is an open-source automation server used to implement Continuous Integration and Continuous Delivery (CI/CD) pipelines.

### 21. What is CI/CD?
- **Continuous Integration (CI)**: Automatically installing dependencies, linting, building, and running automated tests on every code change.
- **Continuous Delivery (CD)**: Ensuring the verified build artifacts are always ready for deployment.

### 22. What is a Jenkinsfile?
A `Jenkinsfile` is a text file checked into the project root that defines the entire CI/CD pipeline as code using Groovy declarative syntax.

### 23. What is a pipeline?
A pipeline is an automated sequence of stages (Checkout, Build, Lint, Selenium, Cypress, JMeter, Publish, Archive) executed by Jenkins.

### 24. What are build artifacts?
Build artifacts are files saved by Jenkins after a pipeline run—such as Surefire XML/HTML reports, failure screenshots, and JMeter JTL/HTML dashboards.

### 25. How does CampusCare authentication work?
When a user submits credentials to `POST /api/auth/login`, Express verifies the `bcryptjs` password hash in MongoDB, signs a JWT containing `{ id, role }`, and returns `{ token, user }`. The frontend stores the token and sends `Authorization: Bearer <token>` on protected requests.

### 26. How are the five Selenium tests executed?
From `automation/selenium/`, run `mvn clean test`. Maven compiles Java 21 sources and Surefire executes `testng.xml`, which runs all five test classes sequentially.

### 27. How does the Cypress flow work?
`automation/cypress/cypress/e2e/student-complaint.cy.js` visits `/login`, logs in using `data-testid` selectors, navigates to `/student/submit`, submits a unique complaint, asserts `submit-success`, and verifies the complaint appears on `/student/complaints`.

### 28. How does JMeter authenticate API requests?
JMeter sends `POST /api/auth/login`, uses a **JSON Extractor** (`$.token`) to save the JWT into `${JWT_TOKEN}`, and attaches `Authorization: Bearer ${JWT_TOKEN}` to `/api/dashboard/student` and `/api/complaints`.

### 29. How are test reports generated?
- **Selenium**: `target/surefire-reports/index.html` and `junitreports/*.xml`
- **Cypress**: Console summary + `cypress/screenshots/` on failure
- **JMeter**: `-l reports/jmeter-results.jtl -e -o reports/jmeter-html` generates an interactive HTML dashboard
- **Jenkins**: `junit` and `archiveArtifacts` steps publish and store all reports.
