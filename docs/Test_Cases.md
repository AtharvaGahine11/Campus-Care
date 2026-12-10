# CampusCare STQA Test Cases

## 1. Selenium Functional Test Cases (Java 21 + TestNG)

| Test Case ID | Test Case Title | Module | Preconditions | Test Steps | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|---|
| TC-SEL-01 | Successful Student Login | Authentication (`/login`) | Frontend (`:5173`) and Backend (`:5001`) running; seeded student exists | 1. Open `/login`<br>2. Enter email in `login-email`<br>3. Enter password in `login-password`<br>4. Click `login-submit`<br>5. Wait for `/student/dashboard` | `student@campuscare.edu` / `Student@123` | Student logs in, navigates to `/student/dashboard`, and `welcome-message` is visible. | Navigated to `/student/dashboard`; `welcome-message` displayed | Passed |
| TC-SEL-02 | Invalid Student Login | Authentication (`/login`) | Frontend (`:5173`) and Backend (`:5001`) running | 1. Open `/login`<br>2. Enter valid email and wrong password<br>3. Click `login-submit`<br>4. Inspect `login-error` | `student@campuscare.edu` / `WrongPassword!999` | Authentication is rejected, `login-error` alert is displayed, and URL remains `/login`. | `login-error` alert displayed; remained on `/login` | Passed |
| TC-SEL-03 | Submit Complaint & Verify | Student Complaints (`/student/submit`) | Student logged in | 1. Open `/student/submit`<br>2. Enter unique title<br>3. Select category `IT & Technical Support`<br>4. Enter description (15+ chars)<br>5. Click `complaint-submit`<br>6. Open `/student/complaints` and search title | Title: `Selenium Lab Projector Issue <ts>`<br>Category: `IT & Technical Support` | `submit-success` badge appears; complaint appears in `complaints-list` on `/student/complaints`. | `submit-success` shown; complaint found in `complaints-list` | Passed |
| TC-SEL-04 | Complaint Form Validation | Student Complaints (`/student/submit`) | Student logged in | 1. Open `/student/submit`<br>2. Leave title, category, description empty<br>3. Click `complaint-submit` | Empty fields | Form blocks submission; `error-title`, `error-category`, and `error-description` are visible; URL stays `/student/submit`. | Native required-field validation blocked submission on `/student/submit` | Passed |
| TC-SEL-05 | Admin Updates Complaint Status | Admin Management (`/admin/complaints`) | Student creates deterministic complaint; Admin logged in | 1. Create unique complaint as student<br>2. Log in as admin at `/admin/login`<br>3. Open `/admin/complaints` and search title<br>4. Click row button, select `In Progress`, click `admin-save-btn`<br>5. Refresh page and re-verify | Status: `In Progress`<br>Admin: `admin@campuscare.edu` | `admin-update-success` confirms update; status remains `IN PROGRESS` after page refresh. | `admin-update-success` shown; `IN PROGRESS` persisted after refresh | Passed |

## 2. Cypress End-to-End Test Case

| Test Case ID | Test Case Title | Module | Preconditions | Test Steps | Test Data | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|---|
| TC-CYP-01 | Student Login → Submit Complaint → Verify in My Complaints | Student E2E | Frontend (`:5173`) and Backend (`:5001`) running | 1. Visit `/login`<br>2. Sign in as student<br>3. Click `quick-submit-complaint`<br>4. Fill unique title, category, description and submit<br>5. Verify `submit-success`<br>6. Visit `/student/complaints` and search title | `student@campuscare.edu`, unique title `Cypress Hostel Wi-Fi <ts>` | Student logs in, submits complaint, sees ticket confirmation, and finds it in `complaints-list`. | Passed in Chrome 159 headless (5s) | Passed |

## 3. Apache JMeter Performance Scenarios

| Scenario ID | Scenario Title | Endpoint & Method | Preconditions | Test Steps | Default Load | Expected Behavior | Actual Result | Status |
|---|---|---|---|---|---|---|---|---|
| TC-JMT-01 | Student Login API Load | `POST /api/auth/login` | Backend running on `:5001`; seeded student | Send JSON `{email, password}`; extract `$.token` into `JWT_TOKEN`; assert HTTP `200` and `"success":true` | 5 threads, 5s ramp-up, 2 loops | HTTP `200`, valid JWT returned, 0% errors under local load. | 10 samples, Avg 79.8 ms, 0.00% error | Passed |
| TC-JMT-02 | Student Dashboard API Load | `GET /api/dashboard/student` | `JWT_TOKEN` extracted from TC-JMT-01 | Send `Authorization: Bearer ${JWT_TOKEN}`; assert HTTP `200` and `"stats"` | 5 threads, 5s ramp-up, 2 loops | HTTP `200`, dashboard stats JSON returned, 0% errors. | 10 samples, Avg 4.8 ms, 0.00% error | Passed |
| TC-JMT-03 | Complaints List API Load | `GET /api/complaints` | `JWT_TOKEN` extracted from TC-JMT-01 | Send `Authorization: Bearer ${JWT_TOKEN}`; assert HTTP `200` and `"complaints"` | 5 threads, 5s ramp-up, 2 loops | HTTP `200`, student complaints array returned, 0% errors. | 10 samples, Avg 5.1 ms, 0.00% error | Passed |
