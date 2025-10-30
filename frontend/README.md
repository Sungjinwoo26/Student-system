# Frontend (Vite + React)

This folder contains a frontend-first skeleton for the Student Management System.

Quick start:

```powershell
cd frontend
npm install
npm run dev
```

The app uses MSW (Mock Service Worker) to intercept requests under `/api/*` so you can develop frontend without a backend.

Edit mock data:
- Open `src/mocks/handlers.js` and update the `students` array. The MSW server is started automatically in development via `src/main.jsx`.
