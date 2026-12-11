# API overview

Base URL: `http://localhost:5000/api`

Authentication uses an HTTP-only cookie named `rc_access`.

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Health check (outside API prefix: `/api/health`) |
| POST | `/auth/register` | Create organization + first administrator |
| POST | `/auth/login` | Sign in and set cookie |
| POST | `/auth/logout` | Clear authentication cookie |
| GET | `/auth/me` | Return authenticated user |
| GET | `/dashboard/stats` | Organization dashboard metrics |
| GET | `/contracts` | Search/filter/paginate contracts |
| POST | `/contracts` | Create a draft |
| GET | `/contracts/:id` | Contract detail |
| PUT | `/contracts/:id` | Update a non-executed contract |
| DELETE | `/contracts/:id` | Delete eligible draft/non-executed contract |
| POST | `/contracts/:id/submit` | Submit for approval |
| POST | `/contracts/:id/documents` | Upload one PDF/DOC/DOCX (10 MB maximum) |
| GET | `/contracts/:id/documents/:fileName` | Authorized document download |
| GET | `/approvals` | List approval tasks |
| POST | `/approvals/:id/decision` | Approve, reject, or request changes |
| GET | `/renewals` | Contracts with dates in next 180 days |
| GET | `/users` | Organization member list (admin) |
| POST | `/users` | Create a team account (admin) |
| GET | `/notifications` | Current user's notifications |
| PATCH | `/notifications/:id/read` | Mark notification as read |

Responses use `{ success: boolean, ... }`. Errors use `{ success: false, message: string }`.
