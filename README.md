<p align="center">
  <img src="readme-assets/campuscare-banner.svg" alt="CampusCare – Your Campus. Your Voice. Our Responsibility." width="100%"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-151C18?style=for-the-badge&logo=react&logoColor=7FB8FF&labelColor=0E1210" alt="Frontend"/>
  <img src="https://img.shields.io/badge/Backend-Node%20%2B%20Express-151C18?style=for-the-badge&logo=nodedotjs&logoColor=9CC9A4&labelColor=0E1210" alt="Backend"/>
  <img src="https://img.shields.io/badge/Database-MongoDB%20Atlas-151C18?style=for-the-badge&logo=mongodb&logoColor=9CC9A4&labelColor=0E1210" alt="Database"/>
  <img src="https://img.shields.io/badge/Auth-JWT%20%2B%20bcryptjs-151C18?style=for-the-badge&logo=jsonwebtokens&logoColor=F5B841&labelColor=0E1210" alt="Auth"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Selenium-5%2F5%20passed-151C18?style=for-the-badge&logo=selenium&logoColor=9CC9A4&labelColor=0E1210" alt="Selenium"/>
  <img src="https://img.shields.io/badge/Cypress-E2E%20configured-151C18?style=for-the-badge&logo=cypress&logoColor=FF7A3D&labelColor=0E1210" alt="Cypress"/>
  <img src="https://img.shields.io/badge/JMeter-API%20%26%20Performance-151C18?style=for-the-badge&logo=apachejmeter&logoColor=FF5C6C&labelColor=0E1210" alt="JMeter"/>
  <img src="https://img.shields.io/badge/Jenkins-CI%2FCD-151C18?style=for-the-badge&logo=jenkins&logoColor=F5B841&labelColor=0E1210" alt="Jenkins"/>
</p>

<p align="center">
  <b>A student helpdesk where complaints are submitted, tracked and resolved, with full software testing built in.</b>
</p>

<p align="center">
  <a href="#-about">About</a> ·
  <a href="#-features">Features</a> ·
  <a href="#-how-a-request-travels">Architecture</a> ·
  <a href="#-getting-started">Getting Started</a> ·
  <a href="#-testing">Testing</a> ·
  <a href="#-project-structure">Structure</a> ·
  <a href="#-roadmap">Roadmap</a>
</p>

---

## ✦ About

CampusCare replaces scattered paper forms and emails with one clear system. Students submit a complaint, watch its status change, and never have to ask "what happened to my request?" again. Administrators see every complaint in one dashboard and update its status, and the change is saved.

The project is also a **Software Testing and Quality Assurance (STQA)** project. The application is tested in layers: browser automation, end-to-end journeys, API performance checks and a CI/CD workflow.

---

## ✦ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🎓 For students</h4>
      Secure login<br/>
      Personal dashboard<br/>
      Submit a complaint with validation<br/>
      View and track complaints<br/>
      Status shown clearly on each ticket
    </td>
    <td width="50%" valign="top">
      <h4>🛠 For administrators</h4>
      Secure admin login<br/>
      View and manage all complaints<br/>
      Update complaint status<br/>
      Status changes persist after refresh<br/>
      Role-based access on protected routes
    </td>
  </tr>
</table>

---

## ✦ How a request travels

Every action follows the same path. A request leaves the browser, is checked for a valid JWT, is saved or read through Mongoose, and the response returns along the same route.

<p align="center">
  <img src="readme-assets/request-flow.svg" alt="Animated request flow from student through React and Express to MongoDB Atlas" width="100%"/>
</p>

<details open>
<summary><b>Architecture at a glance</b></summary>

<br/>

| Layer | What it does | Stack |
|---|---|---|
| **Presentation** | Screens, forms, dashboards | React, Vite, Tailwind CSS, React Router, Axios |
| **Application** | REST API, validation, auth checks | Node.js, Express.js, JWT, bcryptjs |
| **Data** | Stores users and complaints | MongoDB Atlas, Mongoose |

</details>

---

## ✦ Getting started

<details>
<summary><b>Prerequisites</b></summary>

<br/>

- Node.js (LTS) and npm
- A MongoDB Atlas cluster and its connection string
- Git
- Java 21 and Maven (only needed to run the Selenium tests)

</details>

<details>
<summary><b>1. Clone and install</b></summary>

<br/>

```bash
git clone <your-repo-url> CampusCare
cd CampusCare

cd backend  && npm install
cd ../frontend && npm install
```

</details>

<details>
<summary><b>2. Configure the backend</b></summary>

<br/>

Create `backend/.env` with your own values. Do not commit this file. Check the backend's config code for the exact variable names used in your project.

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `PORT` | Backend port, default `5001` |

</details>

<details>
<summary><b>3. Run the app</b></summary>

<br/>

```bash
# terminal 1: backend, http://localhost:5001
cd backend && npm run dev

# terminal 2: frontend, http://localhost:5173
cd frontend && npm run dev
```

Open **http://localhost:5173** in your browser.

</details>

---

## ✦ Testing

Testing is organised by purpose. Each tool answers a different question.

| Tool | Question it answers | Status |
|---|---|---|
| **Selenium** (Java, Maven, TestNG) | Does the user journey work in a real browser? | ✅ **5 of 5 passed** |
| **Cypress** (JavaScript) | Does the complete student complaint workflow work end to end? | 🧩 Configured |
| **Apache JMeter** | Do the APIs respond correctly, and how fast? | 🧩 Configured |
| **Jenkins** | Can build and test stages run automatically? | 🧩 Configured |

<details open>
<summary><b>✅ Verified: Selenium execution</b></summary>

<br/>

| Test case | Result |
|---|---|
| Successful Student Login | Passed |
| Invalid Student Login | Passed |
| Submit Complaint and Verify in List | Passed |
| Complaint Form Validation Prevents Empty Submit | Passed |
| Admin Updates Complaint Status and Persists | Passed |

**Total: 5 · Passed: 5 · Failed: 0 · Skipped: 0 · Duration: 21.945 s**

```bash
cd automation/selenium
mvn clean test
```

</details>

<details>
<summary><b>🧩 Configured: Cypress end-to-end workflow</b></summary>

<br/>

The student complaint journey is automated: login, dashboard check, quick complaint submission, success message, My Complaints navigation, and search for the new complaint.

```bash
cd automation/cypress
npm run cy:run      # headless
npm run cy:open     # interactive
```

</details>

<details>
<summary><b>🧩 Configured: Apache JMeter API plan</b></summary>

<br/>

Four HTTP samplers cover the core API path. The JWT from login is extracted and reused as a Bearer token.

| # | Sampler | Purpose |
|---|---|---|
| 1 | `GET /api/health` | Backend health check |
| 2 | `POST /api/auth/login` | Student login, token extraction |
| 3 | `GET /api/dashboard/student` | Protected dashboard data |
| 4 | `GET /api/complaints` | Protected complaint list |

**Configured thread group:** 2 virtual users · 1-second ramp-up · 1 loop

**Token flow:** JSON Extractor reads `$.token` into `authToken`, then each protected request sends `Authorization: Bearer ${authToken}`.

</details>

<details>
<summary><b>🧩 Configured: Jenkins CI/CD</b></summary>

<br/>

Jenkins is set up to automate the development and testing workflow: checkout, build, test and report. A pipeline can be triggered manually or by source changes. Results are read from the console output and stage view.

```text
Checkout  ➜  Build  ➜  Test  ➜  Report
```

</details>

> **Note:** Items marked 🧩 are configured. Their full results are not claimed here. Results are added only after they are confirmed from the actual run.

---

## ✦ Project structure

```text
CampusCare/
├── frontend/              React + Vite application
├── backend/               Node.js + Express REST API
├── automation/
│   ├── selenium/          Java + Maven + TestNG browser tests
│   ├── cypress/           End-to-end workflow tests
│   └── jmeter/            API performance test plan (.jmx)
├── documentation/         Project and testing documentation
├── readme-assets/         Banner and diagram graphics for this README
└── README.md
```

---

## ✦ Learning outcomes

- Building a full-stack application with a React frontend and a REST backend
- Securing routes with JWT and hashing passwords with bcryptjs
- Automating browser workflows with Selenium and Cypress
- Testing APIs and measuring response behaviour with JMeter
- Understanding how CI/CD pipelines automate build and test stages
- Finding, reporting and verifying defects

---

## ✦ Roadmap

- [ ] Email and in-app notifications on status change
- [ ] Complaint priority and assignment to staff
- [ ] Escalation rules for overdue complaints
- [ ] Analytics dashboard for administrators
- [ ] Higher-load JMeter tests with documented capacity limits
- [ ] Deployment to a hosted environment

---

## ✦ Author

**Atharva Pravin Gahine**
B.Tech, Computer Science and Engineering · ITM Skills University · 2026–2027

<p align="center">
  <img src="readme-assets/campuscare-banner.svg" alt="" width="60%"/>
</p>

<p align="center">
  <sub>Built with care for every student who has ever wished their complaint was heard.</sub>
</p>
