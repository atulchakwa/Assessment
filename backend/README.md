# Task Manager API

REST API with JWT Authentication and Role-Based Access Control.

## Features

- User registration & login with JWT authentication
- Role-based access (user, admin)
- CRUD operations for Tasks
- API versioning (/api/v1)
- Input validation
- Error handling
- Swagger documentation

## Setup

```bash
cd backend
npm install
```

## Run

```bash
# Start MongoDB first
npm start
```

Server runs on http://localhost:5000

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/v1/auth/register | Register user | No |
| POST | /api/v1/auth/login | Login user | No |
| GET | /api/v1/auth/me | Get current user | Yes |
| GET | /api/v1/tasks | Get user tasks | Yes |
| POST | /api/v1/tasks | Create task | Yes |
| PUT | /api/v1/tasks/:id | Update task | Yes |
| DELETE | /api/v1/tasks/:id | Delete task | Yes |
| GET | /api/v1/tasks/all | Get all tasks | Admin |

## Documentation

Access Swagger UI: http://localhost:5000/api-docs

## Tech Stack

- Node.js + Express
- MongoDB (Mongoose)
- JWT for authentication
- bcryptjs for password hashing
- express-validator for validation
- swagger-ui-express for docs