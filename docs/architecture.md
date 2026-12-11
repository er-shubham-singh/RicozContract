# RicozContract architecture

## Runtime topology

- `frontend/`: Next.js App Router application. The same app serves the public marketing pages and the authenticated workspace.
- `backend/`: independent Express 5 REST API using an MVC-oriented structure (`routes -> controllers -> services/models`).
- MongoDB: tenant-owned records are scoped by `organizationId` in API queries.
- Local uploads: used only for local development. Configure a durable private object-storage adapter before production.

## Login flow

1. A visitor registers an organization and first organization administrator.
2. The API hashes the password with bcrypt and creates the organization and user records.
3. The API issues a signed JWT in an HTTP-only cookie; JavaScript cannot read the cookie.
4. The browser calls `/api/auth/me` when entering protected workspace routes.
5. The frontend routes the user according to the role returned by the API. API middleware independently enforces authentication and role authorization.

## Tenant boundary

All contract, approval, renewal, user, notification and audit queries must include the authenticated user's organization identifier. This starter has one organization membership per user and globally unique email addresses. Multi-organization membership and organization switching are later enhancements.

## Contract lifecycle in this MVP

- Create: `draft`.
- Submit: create approval tasks for active organization administrators and legal managers, then set `pending_approval`.
- Approve: once all tasks are approved, set `approved`.
- Reject: set `rejected`.
- Request changes: set `in_negotiation`.

Execution and e-signature provider callbacks are intentionally not simulated.

## Theme system

`next-themes` stores the browser theme preference and supports light, dark, and system modes. CSS variables in `frontend/app/globals.css` are the centralized palette. Default is light.
