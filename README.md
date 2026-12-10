# Week 7 Assignment — Collaborative To-Do REST API

## Requirements
- Node.js (18+ recommended)
- MongoDB Community running locally, or a MongoDB Atlas database URI

## Run in PowerShell
```powershell
cd Backend-node
npm install
npm run dev
```
The included `.env` already sets port 5001 and a local MongoDB URI. If you use Atlas, replace `MONGODB_URI` in `.env` with your own connection string. Do not publish `.env` or credentials.

## Routes
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Check server status |
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks/:id` | Read task |
| PATCH | `/api/tasks/:id` | Partial update |
| PUT | `/api/tasks/:id` | Replace task fields |
| DELETE | `/api/tasks/:id` | Delete task |

Filter list using `?completed=true` or `?completed=false`.

## Testing
Use `api.http` with VS Code REST Client, Postman, or Thunder Client. Create a task first and use its returned `_id` for single-task routes.

## Note
This is a commented educational starter implementation. Run the API and capture your own genuine testing screenshots and video for submission; replace report placeholders with your actual evidence.
