# CampusCare Selenium Test Report

## Test Environment
- **Framework**: Selenium WebDriver 4.27.0 + TestNG 7.10.2 + Maven Surefire 3.5.2
- **Java Version**: Java 21
- **Target URL**: `http://localhost:5173`
- **Test Suite**: `automation/selenium/testng.xml`

## Test Cases Covered
1. `tests.StudentLoginTest` — Valid student login and redirect to `/student/dashboard`
2. `tests.InvalidLoginTest` — Rejection of invalid password and error alert verification
3. `tests.SubmitComplaintTest` — Complaint submission and verification in `/student/complaints`
4. `tests.ComplaintValidationTest` — Empty form submission blocked with field validation messages
5. `tests.AdminStatusUpdateTest` — Admin status update to `In Progress` and persistence after refresh

## Execution Command
```bash
cd automation/selenium
mvn clean test
```

## Execution Results
Executed via `mvn clean test` against `http://localhost:5173` (Chrome 159 headless):

- **Total Tests**: 5
- **Passed**: 5
- **Failed**: 0
- **Skipped**: 0
- **Duration**: 20.12 s (Maven total: 21.85 s)

## Report & Screenshot Locations
- TestNG HTML Report: `automation/selenium/target/surefire-reports/index.html`
- JUnit XML Reports: `automation/selenium/target/surefire-reports/junitreports/*.xml`
- Failure Screenshots: `automation/selenium/target/screenshots/`
