
# CareerTrack – Smart Job Application Management System

**Track Applications. Manage Interviews. Stay Career-Ready.**

A full-stack MERN application designed to help students and job seekers organize job applications, track recruitment progress, manage interviews and follow-ups, and analyze their job search activities through a centralized dashboard.

---

## 1. Project Overview

Job seekers often manage multiple applications across different companies and recruitment platforms. Keeping track of application statuses, interview schedules, company details, and follow-up dates using scattered notes can become difficult.

**CareerTrack** solves this problem by providing a centralized job application management platform where users can organize their applications, monitor recruitment progress, schedule interviews, and analyze their career opportunities.

### Objectives

- Provide a centralized platform for managing job applications.
- Track recruitment stages from application submission to final selection.
- Organize interview schedules and follow-up activities.
- Visualize application statistics through interactive dashboards.
- Maintain secure and private user-specific records.
- Improve organization throughout the job search process.

---

## 2. Features and Functionality

### 2.1 Authentication and Account Management

- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes.
- User profile management.
- Password change functionality.
- User-specific data access.

### 2.2 Job Application Management

- Add, view, edit, and delete job applications.
- Store company name, job title, location, salary, and job description.
- Maintain application dates, job links, and personal notes.
- Search applications by company name or job role.
- Filter applications by status, location, and date.
- Sort and paginate application records.

### 2.3 Application Pipeline

Track applications through five recruitment stages:

- Applied
- Shortlisted
- Interview
- Selected
- Rejected

Users can update application statuses and monitor recruitment progress.

### 2.4 Interview Management

- Schedule interviews for specific job applications.
- Manage multiple interview rounds.
- Record interview dates and times.
- Store interview mode and meeting links.
- Update and delete interview information.
- View upcoming and completed interviews.

### 2.5 Follow-up Management

- Maintain application follow-up dates.
- Identify upcoming and overdue follow-ups.
- Store follow-up notes.
- Organize pending follow-up activities.

### 2.6 Dashboard and Analytics

- Total number of applications.
- Application status distribution.
- Selected and rejected application counts.
- Monthly application trends.
- Interview conversion rate.
- Selection and success rates.
- Recent application activities.
- Upcoming interview information.

All dashboard statistics and analytics are calculated using the authenticated user's actual application data.

### 2.7 User Interface

- Responsive sidebar navigation.
- Modern dashboard layout.
- Interactive charts.
- Reusable React components.
- Loading indicators and empty states.
- Form validation and error messages.
- Responsive layouts for different screen sizes.

---

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| API Integration | Axios |
| Data Visualization | Recharts |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | express-validator |
| Security | Helmet, CORS, Rate Limiting |
| Testing | Jest, Supertest |
| API Testing | Postman |
| Version Control | Git, GitHub |

---

## 4. Application Architecture

CareerTrack follows a client-server architecture. The React frontend communicates with the Express backend through RESTful APIs, while MongoDB stores application data.

### Architecture Diagram

```mermaid
flowchart TD
    A[React Frontend] --> B[Axios HTTP Requests]
    B --> C[Express API Routes]
    C --> D[Authentication Middleware]
    D --> E[Validation Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Database)]
```

### Architecture Components

- **Frontend:** Handles user interactions, navigation, forms, dashboards, and charts.
- **Backend:** Processes API requests and implements application business logic.
- **Authentication Middleware:** Validates JWT tokens and protects private resources.
- **Validation Middleware:** Validates incoming request data.
- **Mongoose:** Defines database schemas and manages MongoDB operations.
- **MongoDB:** Stores users, applications, and interview records.

### Project Folder Structure

```text
careertrack/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
│
├── screenshots/
├── README.md
└── .gitignore
```

---

## 5. Database Design

CareerTrack uses MongoDB with Mongoose for database management.

### 5.1 User Collection

| Field | Description |
|---|---|
| name | User's full name |
| email | Unique email address |
| password | Hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Last update timestamp |

### 5.2 Application Collection

| Field | Description |
|---|---|
| userId | Reference to the associated user |
| companyName | Company name |
| jobTitle | Job position |
| jobDescription | Job description |
| location | Job location |
| workMode | Remote, Hybrid, or On-site |
| employmentType | Employment type |
| salary | Offered salary or package |
| jobLink | Job posting URL |
| applicationDate | Application submission date |
| status | Current application status |
| source | Application source |
| notes | Additional information |
| followUpDate | Next follow-up date |
| lastUpdated | Last application update |
| timestamps | Creation and update timestamps |

### 5.3 Interview Collection

| Field | Description |
|---|---|
| userId | Reference to the associated user |
| applicationId | Reference to the associated application |
| roundName | Interview round |
| interviewDate | Scheduled interview date |
| interviewTime | Scheduled interview time |
| interviewMode | Online or Offline |
| meetingLink | Interview meeting URL |
| interviewerName | Interviewer's name |
| notes | Interview notes |
| status | Interview status |
| timestamps | Creation and update timestamps |

### Data Relationships

- One user can have multiple job applications.
- One user can schedule multiple interviews.
- One application can have multiple interview rounds.
- Each application and interview belongs to its respective user.

---

## 6. REST API Documentation

All API endpoints use the `/api` prefix.

Protected endpoints require a valid JWT Bearer token in the Authorization header.

### 6.1 Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user |
| PUT | `/api/auth/profile` | Update user profile |
| PUT | `/api/auth/change-password` | Change account password |

### 6.2 Application APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve applications |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Retrieve application details |
| PUT | `/api/applications/:id` | Update application |
| DELETE | `/api/applications/:id` | Delete application |

### 6.3 Interview APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/interviews` | Retrieve interviews |
| POST | `/api/interviews` | Schedule an interview |
| GET | `/api/interviews/:id` | Retrieve interview details |
| PUT | `/api/interviews/:id` | Update interview |
| DELETE | `/api/interviews/:id` | Delete interview |

### 6.4 Dashboard and Follow-up APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/followups` | Retrieve follow-up records |
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |
| GET | `/api/dashboard/charts` | Retrieve analytics data |

### Authentication Header Example

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 7. Installation and Setup

### Prerequisites

- Node.js 18 or later.
- npm.
- Git.
- MongoDB local installation or MongoDB Atlas account.

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/careertrack.git

cd careertrack
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Backend Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

### Step 4: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 5: Configure Frontend Environment Variables

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
```

**Important:** Never upload `.env` files, database credentials, or JWT secrets to GitHub.

---

## 8. Running the Application

Run the frontend and backend in two separate terminals.

### Terminal 1 – Backend

```bash
cd backend
npm run dev
```

Backend server:

`http://localhost:5000`

### Terminal 2 – Frontend

```bash
cd frontend
npm run dev
```

Frontend application:

`http://localhost:5173`

Once both servers are running, open the frontend URL in your browser and register an account.

---

## 9. Testing and Validation

Testing focuses on verifying authentication, API functionality, database operations, validation, and user-specific access.

### Testing Scenarios

- Missing and invalid authentication tokens.
- User registration validation.
- Login with incorrect passwords.
- Creating job applications.
- Updating application information.
- Searching application records.
- Deleting applications.
- Preventing cross-user access.
- Creating and deleting interview records.
- Dashboard rate calculations.

### Run Backend Tests

```bash
cd backend
npm test
```

### Run Database Integration Tests

```bash
TEST_MONGO_URI=mongodb://127.0.0.1:27017/careertrack_test npm test
```

**Warning:** The database integration test command uses the specified test database and erases its existing data. Never point it at your development or production database.

### Test Results

**Reported result: 4 of 4 test suites passed with a MongoDB test database.**

The tests cover authentication validation, application CRUD operations, user ownership checks, interview operations, and dashboard calculations.

**Current testing limitation:** Automated frontend tests have not been implemented.

---

## 10. Application Screenshots

The following screenshots demonstrate the application's main interfaces using demo data.

### Dashboard and Applications

| Dashboard | Applications |
|---|---|
| <img width="1917" height="950" alt="image" src="https://github.com/user-attachments/assets/38de37d1-ad5d-4ff2-8cf2-23cb8d5bb891" />


### Pipeline and Interviews

| Application Pipeline | Interview Management |
|---|---|
| <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/9ef7ce34-4c58-4100-92e3-39f9eb4b20df" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/438747a6-a16d-4735-8ed8-9174e59f2335" />


### Analytics and Follow-ups

| Analytics Dashboard | Follow-up Tracker |
|---|---|
| <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/a002485c-103f-4c11-ba3c-93ad95b52b4c" />
 | <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1825399d-fa73-4758-a6fa-af0d99ead02e" />



---

## 11. Deployment

The application is not deployed yet. The following services are planned for deployment.

### Database – MongoDB Atlas

- Create a MongoDB Atlas cluster.
- Configure database access.
- Obtain the MongoDB connection string.
- Add the connection string to backend environment variables.

### Backend – Render

- Connect the GitHub repository.
- Set the backend root directory to `backend`.
- Configure the production start command: `npm start`.
- Add `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL`.
- Deploy the Express application.

### Frontend – Vercel

- Connect the GitHub repository.
- Set the frontend root directory to `frontend`.
- Configure `VITE_API_URL` using the deployed backend API URL.
- Add the necessary SPA rewrite configuration.
- Deploy the React application.

### Deployment Links

- **GitHub Repository:** Add your public GitHub repository URL.
- **Frontend Application:** Not deployed yet.
- **Backend API:** Not deployed yet.

---

## 12. AI Development Experience – Code0
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/923806f8-eaaa-4a54-b9b8-8e2e6cb171a8" />

Code0, the VS Code AI development extension provided for this assessment, was used to assist with selected development activities throughout the development of CareerTrack.

It helped explore implementation approaches, understand existing code, identify potential issues, improve code organization, and develop test cases.

AI-generated suggestions were reviewed and evaluated before being incorporated into the application. The implementation was independently verified through code inspection, application execution, API testing, and database operations.

### 12.1 Specific Code0 Development Tasks

| No. | Development Task | Prompt Used in Code0 |
|---|---|---|
| 1 | Project Architecture Review | Analyze my CareerTrack MERN project structure and suggest improvements to organize frontend components, backend routes, controllers, models, middleware, and services. |
| 2 | REST API Development | Review my Express application APIs and help implement proper CRUD operations for job applications, including request validation, error handling, and appropriate HTTP status codes. |
| 3 | MongoDB Schema and Integration | Review the Mongoose schemas for User, Application, and Interview collections. Identify missing validations, incorrect references, and possible improvements to database operations. |
| 4 | Authentication and Security Review | Analyze my JWT authentication middleware and backend controllers. Check whether protected routes verify user identity and prevent users from accessing or modifying another user's records. |
| 5 | Testing and Debugging | Review my Jest and Supertest test cases for authentication, application CRUD operations, interview management, and cross-user access. Suggest missing test scenarios and help investigate failing tests. |

### 12.2 Code0 Usage and Independent Verification

**Task 1 – Project Architecture Review**

- Objective: Improve the organization of the MERN stack application.
- Code0 Assistance: Reviewed the project structure and suggested ways to organize frontend and backend modules.
- Independent Verification: Checked folder organization, imports, dependencies, and application startup.
- Outcome: Improved project organization and maintainability.

**Task 2 – REST API Development**

- Objective: Implement and review application management APIs.
- Code0 Assistance: Assisted with CRUD implementation, request handling, validation, and error responses.
- Independent Verification: Tested API endpoints using Postman and checked HTTP status codes and returned data.
- Outcome: Improved API implementation and request handling.

**Task 3 – MongoDB Schema and Integration**

- Objective: Review database schemas and relationships.
- Code0 Assistance: Suggested improvements to Mongoose schemas, field validation, references, and database queries.
- Independent Verification: Checked MongoDB records and tested create, retrieve, update, and delete operations.
- Outcome: Improved database consistency and data management.

**Task 4 – Authentication and Security Review**

- Objective: Verify authentication and user-specific resource access.
- Code0 Assistance: Reviewed JWT middleware and controller queries for potential authorization issues.
- Independent Verification: Tested requests using different user accounts and verified that unauthorized access was rejected.
- Outcome: Improved understanding and verification of authentication and ownership checks.

**Task 5 – Testing and Debugging**

- Objective: Improve backend test coverage and identify implementation issues.
- Code0 Assistance: Suggested additional test scenarios for authentication, CRUD operations, interview management, and invalid requests.
- Independent Verification: Executed Jest and Supertest tests and examined actual API responses and database records.
- Outcome: Improved testing coverage and helped identify issues during development.

### 12.3 Summary of AI Development Experience

Using Code0 provided assistance throughout selected stages of development, from understanding the project architecture to reviewing APIs, database operations, authentication, and testing.

The suggestions generated by the AI tool were treated as development assistance rather than automatically accepted solutions. The implementation was reviewed, modified where necessary, and independently tested to ensure that the application behaved as expected.

**Key Learning:** The development process helped strengthen my understanding of MERN stack architecture, RESTful API development, MongoDB integration, JWT authentication, authorization, debugging, and software testing.

### Independent Verification

- Inspected generated code and modified it where necessary.
- Tested API requests and responses.
- Checked database operations.
- Ran backend tests.
- Verified application workflows.

**Note:** Document actual Code0 suggestions and final outcomes after performing these interactions. Do not represent proposed prompts as completed work.

---

## 13. Known Limitations

- Email-based reminders are not implemented.
- Dark mode is not currently supported.
- Automated frontend tests have not been implemented.
- Pipeline and interview dropdowns display up to 100 applications.

These limitations are documented to identify areas for further development.

---

## 14. Future Enhancements

- Drag-and-drop application pipeline.
- Email and calendar notifications.
- Dark mode support.
- Resume and document management.
- Advanced analytics and reporting.
- Interview preparation and feedback tracking.
- Expanded frontend automated test coverage.

---

## 15. Conclusion

CareerTrack provides a centralized solution for managing job applications, recruitment progress, interview schedules, and follow-up activities.

By combining React.js, Node.js, Express.js, and MongoDB, the project demonstrates practical full-stack development concepts, including RESTful API design, database integration, JWT authentication, validation, secure data handling, testing, and application documentation.

The application aims to make the job search process more organized, transparent, and manageable for students and job seekers.

---

**Project:** CareerTrack – Smart Job Application Management System

**Developed for:** Frigga Cloud – Software Developer Intern Technical Assessment

**Technology:** MERN Stack

**Repository:** [Github repo link](https://github.com/DeepikaReddy0717/careertrack)
**Demo video:** [Demo vedio](https://drive.google.com/file/d/1uK1WDDb6_y8N52QSrekG1p-CMJS-dHA2/view?usp=sharing)
