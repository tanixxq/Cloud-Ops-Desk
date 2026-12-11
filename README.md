# CloudOps Desk

A full-stack Cloud Incident & Service Management Platform built with the MERN stack. CloudOps Desk enables authenticated users to create, track, investigate, search, filter and manage service incidents through a centralized dashboard.

## Overview

CloudOps Desk addresses the need for a centralized incident management interface where users can monitor service disruptions and track their resolution status.

### Key Features

- **Authentication:** User registration and login using JWT authentication and bcrypt password hashing.
- **Incident Management:** Create, view, update and delete incidents.
- **Incident Tracking:** Track severity levels (Low, Medium, High, Critical) and statuses (Open, Investigating, Resolved).
- **Search:** Search incidents by title and description.
- **Filtering:** Filter incidents by severity and status, including combined filters.
- **Dashboard:** View incident statistics, including total, open, investigating, resolved and critical incidents.
- **Data Isolation:** Users can only access incidents associated with their own accounts.
- **Responsive Interface:** Responsive dashboard and incident management interface for desktop, tablet and mobile devices.
- **Error Handling:** Centralized backend error handling and request validation.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| HTTP Client | Axios |
| Routing | React Router |
| Icons | Lucide React |
| Date Formatting | date-fns |
| Testing | Node.js Test Runner, Supertest |

## Project Structure

```text
Cloud-Ops-Desk/
├── Client/
│   ├── src/
│   │   ├── components/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   ├── .env.example
│   └── package.json
│
├── Server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── evidence/
│   ├── code0/
│   └── testing/
│
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB database (MongoDB Atlas or a local MongoDB instance)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/tanixxq/Cloud-Ops-Desk.git
cd Cloud-Ops-Desk
```

### 2. Set up the backend

```bash
cd Server
npm install
```

Create a `.env` file using the provided example:

```bash
cp .env.example .env
```

Configure the environment variables using your MongoDB connection string and a secure JWT secret. Refer to `Server/.env.example` for the required variable names.

Start the backend:

```bash
npm run dev
```

The backend uses port `5001` in the local development configuration.

### 3. Set up the frontend

Open another terminal:

```bash
cd Client
npm install
```

Create the frontend environment file:

```bash
cp .env.example .env
```

Configure the API URL according to the backend configuration. The local development API URL is:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:

```bash
npm run dev
```

Vite will display the local frontend URL in the terminal.

## API Overview

The backend exposes RESTful API endpoints under `/api`.

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Incidents

All incident endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/incidents` | Create an incident |
| GET | `/api/incidents` | Retrieve the authenticated user's incidents |
| GET | `/api/incidents/stats` | Retrieve dashboard statistics |
| GET | `/api/incidents/:id` | Retrieve a specific incident |
| PATCH | `/api/incidents/:id` | Update an incident |
| DELETE | `/api/incidents/:id` | Delete an incident |

### Search and Filtering

The incident listing endpoint supports:

- `q`: Search by incident title or description.
- `severity`: Filter by severity.
- `status`: Filter by incident status.
- `page`: Pagination page number.
- `limit`: Number of records per page.

Example:

```http
GET /api/incidents?q=production&severity=Critical&status=Open
```

## Security

CloudOps Desk implements several backend security measures:

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected incident routes.
- User-specific incident ownership checks.
- Whitelisted fields for create and update operations.
- Input validation and centralized error handling.
- Helmet security middleware.
- CORS configuration.

Every incident query is scoped to the authenticated user to prevent unauthorized access to another user's records.

## Testing

The backend integration tests use Node.js's built-in test runner and Supertest.

Run the tests from the `Server` directory:

```bash
npm test
```

The integration test flow covers:

- User registration and duplicate registration handling.
- Successful and unsuccessful login.
- Missing and invalid authentication tokens.
- Incident creation and retrieval.
- User ownership and access restrictions.
- Incident update and deletion.
- Access attempts after deletion.

The frontend can be checked using:

```bash
npm run lint
npm run build
```

## Development Evidence

The `evidence/` directory contains project development and testing documentation, including:

- Code0 architecture exploration notes.
- Express API development evidence.
- MongoDB integration and error-handling evidence.
- Backend health-check evidence.

Three Code0 activities have been documented as part of the development process.

## Current Scope

CloudOps Desk focuses on core incident management workflows, authentication, dashboard statistics and secure user-specific data access.

External alerting integrations, automated monitoring agents and third-party incident notification services are outside the current project scope.

## Author

**Tanishq Singhal**

GitHub: https://github.com/tanixxq
