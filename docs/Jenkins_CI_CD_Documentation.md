# CampusCare Jenkins CI/CD Pipeline Documentation

## 1. Prerequisites & Installation (macOS)
Install Jenkins LTS via Homebrew:
```bash
brew install jenkins-lts
brew services start jenkins-lts
```
Open `http://localhost:8080` and complete the initial unlock wizard.

## 2. Recommended Jenkins Plugins
- **Pipeline** (included in suggested plugins)
- **Git** (included in suggested plugins)
- **Credentials Binding** (for `withCredentials`)
- **JUnit** (publishes `automation/selenium/target/surefire-reports/junitreports/*.xml`)
- **TestNG Results** (optional; uncomment the `testng` step in `Jenkinsfile` if installed)
- **HTML Publisher** (optional, for viewing JMeter HTML dashboards inside Jenkins)

## 3. Global Tool Configuration
Navigate to **Manage Jenkins → Tools**:
1. **JDK**: Add `JDK21` pointing to `/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home` (or `$(/usr/libexec/java_home -v 21)`).
2. **NodeJS**: Add `Node22` (or Node 20+) matching your local Node installation.

## 4. Configuring Jenkins Credentials
Navigate to **Manage Jenkins → Credentials → System → Global credentials** and add **Secret text** credentials with these IDs:
- `campuscare-student-email`
- `campuscare-student-password`
- `campuscare-admin-email`
- `campuscare-admin-password`

Never hardcode MongoDB URIs, JWT secrets, or passwords in `Jenkinsfile`.

## 5. Creating the Pipeline Job
1. Click **New Item** → Enter `CampusCare-STQA-Pipeline` → Select **Pipeline**.
2. Under **Pipeline**, set **Definition** to **Pipeline script from SCM**.
3. Select **Git**, enter your repository URL/path, and set **Script Path** to `Jenkinsfile`.
4. Save and click **Build with Parameters**.

## 6. Pipeline Stages
1. `Checkout`
2. `Environment Verification`
3. `Backend Dependency Installation`
4. `Frontend Dependency Installation`
5. `Frontend Lint`
6. `Frontend Production Build`
7. `Selenium Test Execution` (controlled by `RUN_SELENIUM`)
8. `Cypress E2E Test Execution` (controlled by `RUN_CYPRESS`)
9. `JMeter Performance Test` (optional via `RUN_JMETER`)
10. `Publish Test Reports`
11. `Archive Artifacts`

## 7. Viewing Reports & Artifacts
- Open any build → **Test Result** for JUnit/TestNG pass/fail breakdown.
- Open **Build Artifacts** to inspect Surefire reports, Selenium failure screenshots, Cypress screenshots, and JMeter JTL/HTML outputs.

## 8. Troubleshooting
- **Java/Node not found**: Verify tool names `JDK21` and `Node22` in **Manage Jenkins → Tools** match `Jenkinsfile`.
- **502 Proxy / Connection Refused during Selenium/Cypress**: Ensure CampusCare backend (`:5001`) and frontend (`:5173`) are running or started prior to UI stages.
- **Cypress binary missing**: Run `npx cypress install` inside `automation/cypress` on the Jenkins agent.
