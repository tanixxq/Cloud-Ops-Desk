# CloudOps Desk

### Cloud Incident & Service Management Platform

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge)](https://cloud-ops-desk.vercel.app)
[![Frontend](https://img.shields.io/badge/Frontend-Vercel-black?style=flat-square&logo=vercel)](https://cloud-ops-desk.vercel.app)
[![Backend](https://img.shields.io/badge/Backend-Render-purple?style=flat-square)](https://cloud-ops-desk.onrender.com/api/health)
[![Database](https://img.shields.io/badge/Database-MongoDB%20Atlas-green?style=flat-square&logo=mongodb)](https://www.mongodb.com/atlas)

CloudOps Desk is a full-stack incident management application designed to help teams track, manage, and monitor cloud infrastructure incidents through a centralized dashboard.

The application provides authenticated access, incident lifecycle management, severity-based classification, search, filtering, and dashboard statistics.

**Live Application:** https://cloud-ops-desk.vercel.app

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Application Architecture](#application-architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Code0 and Development Evidence](#code0-and-development-evidence)
- [Deployment](#deployment)
- [Security](#security)
- [Development Highlights](#development-highlights)

---

## Overview

CloudOps Desk provides a centralized interface for managing cloud-related incidents.

Users can register and authenticate, create incidents, assign severity levels, track resolution status, and monitor incident statistics through a dashboard.

Each incident is associated with its authenticated owner, ensuring users can access and manage only their own records.

The project was developed to demonstrate practical full-stack engineering concepts, including REST API design, authentication, database integration, frontend state management, validation, error handling, testing, and deployment.

## Features

### Authentication & Authorization

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific incident access.

### Incident Management

- Create, view, update, and delete incidents.
- Track affected services.
- Add incident descriptions.
- Classify incidents by severity:
  - Low
  - Medium
  - High
  - Critical
- Track incident status:
  - Open
  - Investigating
  - Resolved

### Dashboard & Analytics

- Centralized incident dashboard.
- Incident statistics and status summaries.
- Severity-based statistics.
- Dashboard updates following incident changes.

### Search & Filtering

- Search incidents by title and description.
- Filter by severity.
- Filter by incident status.
- Combine search and filters.

### Responsive Interface

- Responsive layouts for desktop, tablet, and mobile.
- Dedicated mobile and tablet navigation.
- Mobile-friendly incident cards.
- Desktop incident table.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| HTTP Client | Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| Security | Helmet, CORS |
| Testing | Node.js Test Runner, Supertest |
| Deployment | Vercel, Render |

---

## Application Architecture

CloudOps Desk follows a client-server architecture.

```text
                 CLIENT
          React + Vite + Tailwind
                    |
                    |
              Axios Requests
                    |
                    v
               EXPRESS API
                    |
          ---------------------
          |         |         |
        Routes  Middleware  Controllers
          |         |         |
          |      JWT Auth     |
          |                   |
          ---------------------
                    |
                    v
                 MONGOOSE
                    |
                    v
               MONGODB ATLAS
```

### Request Flow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express API.
3. Authentication middleware validates JWT tokens for protected routes.
4. Controllers execute application logic.
5. Mongoose communicates with MongoDB Atlas.
6. The API returns structured responses to the frontend.
7. React updates the interface based on the returned data.

---

## Project Structure

```text
Cloud-Ops-Desk/
│
├── Client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
│
├── Server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── evidence/
│   ├── code0/
│   │   ├── ACTIVITIES.md
│   │   └── activity-02-express.png
│   │
│   └── testing/
│       ├── health-check-200.png
│       └── mongodb-connection-and-error-handling.png
│
└── README.md
```

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB Atlas account or MongoDB connection URI
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/tanixxq/Cloud-Ops-Desk.git
cd Cloud-Ops-Desk
```

### 2. Configure the Backend

```bash
cd Server
npm install
```

Create a `.env` file inside the `Server` directory.

Use the `.env.example` file as a reference.

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5001`

### 3. Configure the Frontend

Open another terminal from the project root:

```bash
cd Client
npm install
```

Create a `.env` file inside the `Client` directory:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at the Vite development URL, usually:

`http://localhost:5173`

---

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for signing JWT tokens |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

Never commit actual `.env` files or production credentials to the repository.

---

## API Documentation

Base URL (local):

`http://localhost:5001/api`

Base URL (production):

`https://cloud-ops-desk.onrender.com/api`

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API availability |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user |

### Incident Management

All incident endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/incidents` | Create an incident |
| GET | `/incidents` | Retrieve incidents |
| GET | `/incidents/stats` | Retrieve dashboard statistics |
| GET | `/incidents/:id` | Retrieve a specific incident |
| PATCH | `/incidents/:id` | Update an incident |
| DELETE | `/incidents/:id` | Delete an incident |

### Query Parameters

The incident listing endpoint supports:

| Parameter | Description |
|---|---|
| `q` | Search incidents by title or description |
| `severity` | Filter by severity |
| `status` | Filter by incident status |
| `page` | Pagination page |
| `limit` | Number of records per page |

Protected requests must include a JWT:

```http
Authorization: Bearer <your_jwt_token>
```

---

## Testing

The backend includes integration tests using Node.js's built-in test runner and Supertest.

### Run Backend Tests

```bash
cd Server
npm test
```

The integration test suite covers authentication, invalid credentials, protected routes, incident operations, and user ownership restrictions.

### Frontend Quality Checks

```bash
cd Client
npm run lint
npm run build
```

These commands run ESLint checks and generate an optimized production build.

### Manual Testing

The application was also manually tested for:

- Registration and login.
- Incident creation, editing, and deletion.
- Search and filtering.
- Dashboard statistics updates.
- Protected route behavior.
- User data isolation.
- Responsive layouts.
- Production frontend and backend integration.

Testing evidence is available in the `evidence/` directory.

---

## Code0 and Development Evidence

Code0 was used during the development process to assist with backend implementation. The project also includes supporting evidence of API and database integration testing.

The documented activities and their corresponding evidence are listed below.

### Documented Activities

| Activity | Description | Evidence |
|---|---|---|
| Activity 01 | Initial Express backend implementation using Code0 | [Express Implementation](code0/activity-02-express.png) |
| Activity 02 | API health-check verification and successful HTTP 200 response | [Health Check](testing/health-check-200.png) |
| Activity 03 | MongoDB integration, successful connection, and connection error handling | [MongoDB Testing](testing/mongodb-connection-and-error-handling.png) |

Detailed activity descriptions are available in [ACTIVITIES.md](code0/ACTIVITIES.md).

These materials document the development and verification process, including AI-assisted implementation and subsequent testing.

---

## Deployment

The application is deployed using the following services:

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://cloud-ops-desk.vercel.app |
| Backend | Render | https://cloud-ops-desk.onrender.com |
| Database | MongoDB Atlas | Cloud-hosted database |

### Production Configuration

The deployed frontend uses the following environment variable:

```env
VITE_API_URL=https://cloud-ops-desk.onrender.com/api
```

The backend uses production environment variables configured through the Render dashboard.

Vercel rewrites frontend routes to `index.html` to support React Router client-side navigation and direct page refreshes.

The backend restricts cross-origin requests to the configured frontend origins.

**Note:** Render's free instance may spin down after inactivity, which can cause a delay on the first request.

---

## Security

Security measures implemented in the application include:

- Password hashing with bcrypt.
- JWT-based authentication.
- Protected incident routes.
- User ownership validation for incident operations.
- Request validation and error handling.
- Helmet security headers.
- Restricted CORS origins.
- Environment-based configuration.
- Prevention of unauthorized access to other users' incident records.

---

## Development Highlights

This project provided practical experience with:

- Designing and implementing RESTful APIs.
- Structuring an Express application using routes, controllers, middleware, and models.
- Implementing authentication and authorization.
- Working with MongoDB and Mongoose.
- Managing frontend state and API integration.
- Debugging frontend-backend integration issues.
- Writing backend integration tests.
- Deploying and configuring a full-stack application.

---

## Author

**Tanishq Singhal**

GitHub: [@tanixxq](https://github.com/tanixxq)

Project Repository: [Cloud-Ops-Desk](https://github.com/tanixxq/Cloud-Ops-Desk)

---

*Built as a full-stack software engineering project to demonstrate practical MERN development, backend architecture, authentication, testing, and deployment.*