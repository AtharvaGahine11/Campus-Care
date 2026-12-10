# CampusCare Jenkins CI/CD Integration

## Overview
**Jenkins** is an open-source automation server used to orchestrate Continuous Integration and Continuous Delivery (CI/CD) pipelines. For **CampusCare**, Jenkins automates dependency verification, frontend linting and production builds, Selenium TestNG UI tests, Cypress E2E tests, Apache JMeter API load tests, JUnit test publishing, and artifact archiving.

## Pipeline Architecture
```text
Local CampusCare Project (/Users/atharvagahine/Desktop/CampusCare)
  ├── 1. Checkout / Project Inspection (Java 21, Maven, Node, JMeter)
  ├── 2. Backend Dependency Installation (npm install)
  ├── 3. Frontend Dependency Installation (npm install)
  ├── 4. Frontend Production Build (oxlint + vite build)
  ├── 5. Start Local Test Servers (:5001 backend + :5174 IPv4 frontend)
  ├── 6. Selenium TestNG Execution (mvn clean test)
  ├── 7. Cypress E2E Execution (npm run cy:run)
  ├── 8. JMeter API Performance Test (jmeter -n + generate-data.mjs)
  ├── 9. Publish Test Reports (JUnit XML)
  └── 10. Archive Build Artifacts (Surefire + JMeter reports)
```

## Executing the Pipeline
1. Open Jenkins at `http://localhost:8080`.
2. Sign in with your Jenkins administrator account.
3. Open **CampusCare-CI-CD-Pipeline**.
4. Click **Build with Parameters** (or **Build Now**).
5. Monitor **Stage View / Pipeline Overview**, **Console Output**, and **Test Result**.

## Actual Execution Status
_Pending Jenkins UI login & build trigger (see `pipeline-notes.md` for live environment details)._
