# Task Manager - React Frontend

React frontend for Task Manager API.

## Setup

```bash
cd frontend-react
npm install
```

## Run

```bash
npm start
```

App runs on http://localhost:3000

## Features

- User registration & login
- JWT authentication
- Dashboard with CRUD operations
- Error/success messages

## API Connection

Edit `src/context/AuthContext.js` to change API URL:
```javascript
const API_URL = 'http://localhost:5000/api/v1';
```

## Requires Backend

Start backend first:
```bash
cd backend
npm start
```

Backend: http://localhost:5000
API Docs: http://localhost:5000/api-docs