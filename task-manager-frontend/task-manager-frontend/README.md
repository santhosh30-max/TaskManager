# TaskFlow – Task Manager Frontend

React + Vite frontend for an existing Spring Boot REST API. It contains no backend code and no mock data: every list, form and button talks to your API through Axios.

## Requirements
- Node.js 18 or newer
- Your backend running at `http://localhost:8080/api`

## Install and run
```bash
cd task-manager-frontend
npm install
npm run dev
```
Open http://localhost:5173.

Other commands: `npm run build` (production build in `dist/`) and `npm run preview`.

## API configuration
The base URL lives in `src/config/api.js` and defaults to `http://localhost:8080/api`.
To point at another server without editing code, copy `.env.example` to `.env` and change `VITE_API_BASE_URL`.

| Action in the app | Request |
| --- | --- |
| Load tasks (all pages, Retry button) | `GET /tasks` |
| Open the Edit form | `GET /tasks/{id}` |
| Create task | `POST /tasks` |
| Save edit / Mark complete / Reopen | `PUT /tasks/{id}` |
| Delete task | `DELETE /tasks/{id}` |

Task shape: `{ id, title, description, completed }`. The list refreshes after every create, update and delete. No authentication headers are sent.

## CORS
The browser calls the API from `http://localhost:5173`, so your backend must allow that origin. If you see "Can't reach the server … (CORS)" while the backend is running, add this on the backend side (for example `@CrossOrigin(origins = "http://localhost:5173")` on the task controller, or an equivalent global CORS config).

## Structure
```
src/
  assets/       logo
  components/   Sidebar, TaskCard, TaskFormModal, SearchFilter, StatsCards, ...
  config/       api.js (base URL)
  context/      TaskContext.jsx (state + API-backed actions)
  hooks/        useTaskActions.jsx (create / edit / delete flow)
  pages/        Dashboard, TaskListPage (All / Completed / Pending)
  services/     api.js (Axios instance, error messages), taskService.js
  App.jsx  main.jsx  index.css  App.css
```
