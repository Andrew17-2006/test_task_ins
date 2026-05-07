# TODO App

# Features

- JWT Authentication
- Register / Login
- Create tasks
- Edit tasks
- Update task status
- Delete tasks
- Filter tasks by status
- Sort tasks
- Responsive UI
- Protected routes
- Inline task editing
- Status-based task highlighting

---

# UI Features

- Responsive design for mobile and desktop
- Status glow effects for tasks
- Smooth hover animations
- Inline editing for tasks
- Character limits for task fields
- Custom styled forms and buttons

---

# Tech Stack

## Frontend

- React
- TypeScript
- React Query
- Zustand
- React Router
- Axios
- Vite

## Backend

- Express.js
- TypeScript
- Sequelize
- PostgreSQL
- JWT
- bcrypt

---

# Project Structure

## Frontend

```bash
frontend/
├── src/
│   ├── api/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── router/
│   ├── store/
│   ├── styles/
│   └── types/
```

## Backend

```bash
backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── types/
│   └── utils/
```

---

# Installation

## Clone repository

```bash
git clone <repository-url>
```

---

# Backend Setup

## Open backend folder

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Create `.env`

```env
PORT=5000

DB_NAME=todo_db
DB_USER=postgres
DB_PASSWORD=pass
DB_HOST=localhost
DB_PORT=5432

JWT_SECRET=secretik
```

## Run backend

```bash
npm run dev
```

---

# Frontend Setup

## Open frontend folder

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Run frontend

```bash
npm run dev
```

---

# API Routes

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Tasks

### Get tasks

```http
GET /api/tasks
```

### Filter tasks

```http
GET /api/tasks?status=done
```

### Create task

```http
POST /api/tasks
```

### Update task

```http
PUT /api/tasks/:id
```

### Delete task

```http
DELETE /api/tasks/:id
```

---

# Task Statuses

- todo
- in_progress
- done

---

# Author

Andriy Veretelnyk
