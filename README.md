# Task Manager

A full-stack task management app built with ASP.NET Core 9 and React + TypeScript.

## Stack

- **Backend:** ASP.NET Core 9 Web API, Entity Framework Core 9, SQLite
- **Frontend:** React 18, TypeScript, Vite

## Features

- Create, update, and delete tasks
- Filter tasks by status (todo / in_progress / done)
- Inline status change via dropdown
- Delete with confirmation dialog
- Due date support with overdue highlighting (red) for past-due tasks that are not done
- Loading and error states on all async operations
- Tasks persist to a local SQLite database (tasks.db, auto-created on first run)

## Prerequisites

- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js 18+](https://nodejs.org/)

## Running Locally

### 1. Start the backend

```bash
cd TaskManager.Api
dotnet run --launch-profile http
```

The API will start at `http://localhost:5006`. The SQLite database is created automatically on first run -- no migrations needed.

Swagger UI is available at `http://localhost:5006/swagger`.

### 2. Start the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

## API Reference

| Method | Route | Description |
|--------|-------|-------------|
| GET | /tasks | List all tasks |
| GET | /tasks?status=todo | Filter by status |
| GET | /tasks/:id | Get a single task |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

### Status values

`todo`, `in_progress`, `done`

### Create task request body

```json
{
  "title": "My task",
  "description": "optional",
  "dueDate": "2026-07-01T00:00:00Z"
}
```

### Update task request body (all fields optional)

```json
{
  "title": "Updated title",
  "status": "in_progress",
  "dueDate": "2026-07-01T00:00:00Z"
}
```

## Notes

- CORS is configured to allow `http://localhost:5173` (the Vite dev server)
- If Vite starts on a different port, update `WithOrigins` in `Program.cs` and `BASE_URL` in `src/api/tasks.ts`
