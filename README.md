# Todo App — React + .NET 8 + MySQL

A simple full-stack todo list POC.

## Stack

| Layer    | Tech                                    |
| -------- | --------------------------------------- |
| Frontend | React 18 + TypeScript + Vite            |
| Backend  | .NET 8 Minimal API + EF Core 8 + Pomelo |
| Database | MySQL 8                                 |

## Features

- Add todo items
- Mark items as complete / incomplete
- Delete items

## Getting Started

### 1. Start MySQL

```bash
docker compose up -d
```

### 2. Start the API

```bash
cd backend
dotnet run
```

The API runs at `http://localhost:5000`. EF Core migrations run automatically on startup.

### 3. Start the frontend

```bash
cd frontend
npm install   # first time only
npm run dev
```

The app opens at `http://localhost:5173`.

## API Endpoints

| Method | Path               | Description          |
| ------ | ------------------ | -------------------- |
| GET    | /api/todos         | List all todos       |
| POST   | /api/todos         | Create a todo        |
| PATCH  | /api/todos/{id}    | Toggle completed     |
| DELETE | /api/todos/{id}    | Delete a todo        |
