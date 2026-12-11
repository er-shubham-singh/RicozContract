# RicozContract — Full-stack CLM starter

A JavaScript monorepo starter for an enterprise Contract Lifecycle Management application. It includes a public marketing website and a protected SaaS workspace, with a separate Express MVC-style API and MongoDB persistence.

## Included in this ZIP

### Public website
- Landing page, features, pricing, contact inquiry UI
- Login and organization registration pages
- Responsive layouts and shared RicozContract branding

### Authenticated workspace
- Organization-scoped dashboard metrics sourced from MongoDB
- Contracts list, search, status filter, create draft, detail, edit-ready APIs
- PDF/DOC/DOCX attachment upload and authenticated download
- Approval tasks: approve, reject, request changes
- Upcoming renewal list
- Organization users and roles: list and create employee/legal manager/approver accounts
- Light, dark, and system theme options

### Backend
- Express 5 API, MVC-oriented routes/controllers/models
- MongoDB / Mongoose schemas
- HTTP-only JWT cookie authentication
- Organization-scoped contract and approval queries
- Role authorization, input validation, CORS allow-list, Origin guard, Helmet, auth rate limiting
- Audit logs and a daily renewal reminder job (in-app notifications)
- Demo seed script

## Requirements

- Node.js 20.9 or newer (Node 22/24 LTS is a good choice)
- npm 10 or newer
- MongoDB 7/8, MongoDB Atlas, or Docker

## 1. Configure environment

From the project root:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.local.example frontend/.env.local

On Windows PowerShell, use `Copy-Item backend/.env.example backend/.env` and `Copy-Item frontend/.env.local.example frontend/.env.local`.
```

Edit `backend/.env`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/ricozcontract
JWT_SECRET=replace-this-with-a-random-secret-at-least-32-characters-long
FRONTEND_URL=http://localhost:3000
PORT=5000
NODE_ENV=development
COOKIE_NAME=rc_access
ENABLE_CRON=true
```

Edit `frontend/.env.local` if your API is not running at the default address:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Do not commit `.env` files or production secrets.

## 2. Start MongoDB

Use a local MongoDB service, Atlas connection string, or Docker:

```bash
docker compose up -d mongodb
```

## 3. Install dependencies and seed demo data

```bash
npm install
npm run seed
```

Demo accounts (change the password immediately; these credentials are for local development only):

- Organization Admin: `admin@ricozcontract.local` / `ChangeMe123!`
- Legal Manager: `legal@ricozcontract.local` / `ChangeMe123!`

The seed script adds example contract records so the dashboard is populated. The example records are demo data, not real client contracts. The current MVP supports organization admin, employee, legal manager, and approver portal access. Super-admin and external-party roles are reserved in the schema but blocked until their dedicated portal and permission model are implemented.

## 4. Run both applications

```bash
npm run dev
```

Open:

- Public website: http://localhost:3000
- API health check: http://localhost:5000/api/health

Alternatively run separately:

```bash
npm run dev:api
npm run dev:web
```

## 5. Build and check

```bash
npm run check
npm run build
```

## Project structure

```text
ricozcontract/
├── frontend/              # Next.js App Router (JavaScript)
│   ├── app/                # Public routes + workspace routes
│   ├── components/         # Shared UI and protected app shell
│   ├── context/            # Client authentication context
│   └── lib/                # API client and formatting helpers
├── backend/               # Express MVC-style API
│   ├── src/config/         # Database configuration
│   ├── src/controllers/    # HTTP controllers
│   ├── src/models/         # Mongoose models
│   ├── src/routes/         # REST endpoints
│   ├── src/middleware/     # Auth, upload, origin, error handling
│   ├── src/jobs/           # Renewal reminders
│   └── scripts/            # Seed script
├── docs/                   # Architecture, API and production checklist
└── docker-compose.yml      # Local MongoDB
```

## Important implementation boundaries

This is a working MVP foundation, not a completed enterprise CLM product. Workflow builder, negotiation/redlining UI, e-signature provider integration, obligation/milestone management, PDF exports, subscription billing, email delivery, contact form delivery, and production cloud storage still need implementation/configuration. The related sidebar items are intentionally marked as upcoming rather than presented as working features.

- Digital signing is not simulated. Configure a provider such as DocuSign and verify provider callbacks before using it for real agreements.
- Local disk upload is development-only. Use private object storage and malware scanning in production.
- The renewal job creates in-app notifications for due dates. Configure an external queue for reliable multi-instance processing.
- Dashboard metrics and contract records are read from MongoDB; seeded example records are provided only for local demonstration.

See `docs/production-readiness.md` before deployment.

## References used for architecture

- Next.js App Router and authentication guidance: https://nextjs.org/docs/app and https://nextjs.org/docs/app/guides/authentication
- Express production security guidance: https://expressjs.com/en/advanced/best-practice-security/
- OWASP Session Management Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- Mongoose documentation: https://mongoosejs.com/docs/
