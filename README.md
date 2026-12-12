# CareerTrack

## 1. Description
A job application management system for students and job seekers. It solves the problem of tracking applications, interviews and follow-ups across scattered notes.
Objectives: keep private per-user records, show pipeline progress and calculate outcomes from real data.

## 2. Features
- Register, login, logout, profile update, password change
- Application CRUD with search, filters, sorting and pagination
- Status pipeline, interview scheduling, follow-up reminders
- Dashboard and analytics with charts
- Responsive sidebar layout

## 3. Technologies
React, Vite, Tailwind CSS, React Router, Axios, Recharts, Lucide; Node.js, Express, MongoDB, Mongoose; JWT, bcryptjs, express-validator, Helmet; Jest, Supertest.

## 4. Architecture
```mermaid
flowchart LR
  UI[React pages] -->|Axios + JWT| R[Express routes] --> M[Auth and validation] --> C[Controllers] --> DB[(MongoDB)]
```
    backend/src   config controllers middleware models routes validators utils
    frontend/src  components context hooks layouts pages services utils

Models: User (name, email, hashed password). Application (userId, company, role, job details, status, follow-up date). Interview (userId, applicationId, round, date, time, mode, status).

API (all under /api; everything except register and login needs a Bearer token):

| Route | Methods |
|---|---|
| /auth/register, /auth/login | POST |
| /auth/me | GET |
| /auth/profile, /auth/change-password | PUT |
| /applications | GET, POST |
| /applications/:id | GET, PUT, DELETE |
| /interviews | GET, POST |
| /interviews/:id | GET, PUT, DELETE |
| /followups, /dashboard/stats, /dashboard/charts | GET |

## 5. Setup
Needs Node.js 18+ and MongoDB (local or Atlas).

    cd backend && cp .env.example .env && npm install
    cd ../frontend && cp .env.example .env && npm install

Set MONGO_URI and a long random JWT_SECRET in backend/.env.

## 6. Run and test
    cd backend && npm run dev      # http://localhost:5000
    cd frontend && npm run dev     # http://localhost:5173

    cd backend && npm test
    TEST_MONGO_URI=mongodb://127.0.0.1:27017/careertrack_test npm test

The second command includes the database test and ERASES that database. Without TEST_MONGO_URI it is skipped.

## 7. Screenshots
Demo data.
![Dashboard](screenshots/dashboard.png)
![Applications](screenshots/applications.png)
![Pipeline](screenshots/pipeline.png)
![Interviews](screenshots/interviews.png)
![Analytics](screenshots/analytics.png)

## Deployment
1. Create a MongoDB Atlas cluster.
2. Deploy backend (e.g. Render, root `backend`, start `npm start`) with MONGO_URI, JWT_SECRET, CLIENT_URL.
3. Deploy frontend (e.g. Vercel, root `frontend`) with VITE_API_URL=https://your-api/api, and add an SPA rewrite to index.html.

Demo link: not deployed yet.

## 8. AI Development Experience - Code0
TO BE COMPLETED BY THE AUTHOR with real usage only.

## 9. Code0 tasks (3 to 5)
| Task | Prompt used | Suggestion received | How I verified it | Outcome |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

## Known limitations
No dark mode, email reminders or frontend tests. Pipeline and interview dropdown show up to 100 applications. Tokens are kept in sessionStorage.

## Future improvements
Drag-and-drop pipeline, dark mode, frontend tests, code splitting.
