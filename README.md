# Task Manager

ASP.NET Core 9 API + React/TypeScript frontend.

## Run the backend

```bash
cd TaskManager.Api
dotnet run --launch-profile http
```

API runs at `http://localhost:5006`. Swagger at `http://localhost:5006/swagger`. SQLite database is created automatically.

## the frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`.

## Notes

- YOu'll have to run the frontend/backend at the same time
- If Vite picks a different port, update `BASE_URL` in `src/api/tasks.ts` and the CORS origin in `Program.cs`
